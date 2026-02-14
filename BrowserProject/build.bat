@echo off
setlocal

REM Build script for Native CEF Browser
echo Building Native CEF Browser...

REM Check if Visual Studio is available
if not defined VCINSTALLDIR (
    echo Error: Visual Studio environment not detected.
    echo Please run this script from a Visual Studio Developer Command Prompt.
    exit /b 1
)

REM Create build directory
if not exist build mkdir build
cd build

REM Configure with CMake
echo Configuring with CMake...
cmake .. -G "Visual Studio 16 2019" -A x64

if errorlevel 1 (
    echo CMake configuration failed!
    exit /b 1
)

REM Build the project
echo Building the project...
cmake --build . --config Release

if errorlevel 1 (
    echo Build failed!
    exit /b 1
)

echo Build completed successfully!
echo Executable is located at: build\Release\NativeBrowser.exe
pause