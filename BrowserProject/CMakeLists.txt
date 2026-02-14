cmake_minimum_required(VERSION 3.15)
project(NativeBrowser)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Set CEF_ROOT to the path of your CEF installation
set(CEF_ROOT "${CMAKE_CURRENT_SOURCE_DIR}/third_party/cef")

# Find CEF
find_package(CEF REQUIRED HINTS ${CEF_ROOT})

# Add executable
add_executable(${PROJECT_NAME} WIN32
    src/main.cpp
    src/browser/browser_app.cpp
    src/browser/browser_window.cpp
    src/browser/tab_manager.cpp
    src/ui/window_manager.cpp
    src/ui/controls.cpp
    src/core/settings_manager.cpp
    src/core/download_manager.cpp
    src/utils/helpers.cpp
    resources/app.rc
)

# Link against CEF
target_link_libraries(${PROJECT_NAME} PRIVATE ${CEF_LIBRARIES})
target_include_directories(${PROJECT_NAME} PRIVATE ${CEF_INCLUDE_DIRS})
target_compile_definitions(${PROJECT_NAME} PRIVATE ${CEF_COMPILE_DEFINITIONS})

# Additional Windows-specific configurations
if(WIN32)
    target_compile_definitions(${PROJECT_NAME} PRIVATE _CRT_SECURE_NO_WARNINGS)
    set_target_properties(${PROJECT_NAME} PROPERTIES
        LINK_FLAGS "/MANIFEST:NO"
    )
endif()

# Copy CEF resources to output directory
add_custom_command(TARGET ${PROJECT_NAME} POST_BUILD
    COMMAND ${CMAKE_COMMAND} -E copy_directory
    ${CEF_BINARY_DIR} $<TARGET_FILE_DIR:${PROJECT_NAME}>
    COMMENT "Copying CEF binaries to output directory")