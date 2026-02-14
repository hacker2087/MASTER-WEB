# CEF Setup Guide for Native Browser

This document provides instructions for setting up the Chromium Embedded Framework (CEF) for the Native Browser project.

## Prerequisites

- Visual Studio 2019 or later
- CMake 3.15 or later
- Windows 10 SDK
- Git for Windows (optional, for downloading CEF)

## Downloading CEF

1. Visit the official CEF builds page: https://cef-builds.spotifycdn.com/index.html
2. Download the latest CEF Binary Distribution for Windows 64-bit
3. Extract the archive to `BrowserProject/third_party/cef/`

The extracted structure should look like:
```
BrowserProject/
└── third_party/
    └── cef/
        ├── Release/
        ├── Resources/
        ├── include/
        ├── libcef_dll/
        └── CMakeLists.txt (from the CEF distribution)
```

## Alternative: Using Git to Clone CEF

If you prefer to use git:

```bash
cd BrowserProject/third_party
git clone https://github.com/chromiumembedded/cef.git
# Or download a pre-built version from the Spotify CDN
```

## CMake Configuration

The CMakeLists.txt file is already configured to find CEF in the `third_party/cef` directory. If you place CEF in a different location, update the `CEF_ROOT` variable in CMakeLists.txt:

```cmake
set(CEF_ROOT "${CMAKE_CURRENT_SOURCE_DIR}/third_party/cef")
```

## Building CEF Dependencies

If you're building from source, you'll need to build CEF first:

1. Follow the official CEF build instructions: https://bitbucket.org/chromiumembedded/cef/wiki/BranchesAndBuilding
2. Make sure to build for the correct architecture (x64) and configuration (Release)

## Setting Up Environment Variables

Optionally, you can set the `CEF_ROOT` environment variable to point to your CEF installation:

```cmd
set CEF_ROOT=C:\path\to\your\cef\directory
```

## Verification

To verify your CEF setup:

1. Make sure the following directories exist in your CEF folder:
   - `Release/` or `Debug/` with CEF DLLs
   - `Resources/` with CEF resources
   - `include/` with CEF headers
   - `libcef_dll/` with CEF library files

2. Run CMake configuration to ensure it can find CEF:
```cmd
cd BrowserProject/build
cmake ..
```

If CMake reports that it cannot find CEF, check the path in the CMakeLists.txt file.

## Troubleshooting

### Common Issues:

1. **CMake cannot find CEF**: Verify the path in CMakeLists.txt and ensure CEF is properly extracted

2. **Missing DLLs at runtime**: Make sure the CEF binary files (libcef.dll, etc.) are in the same directory as your executable

3. **Linker errors**: Verify that you have the correct CEF libraries for your platform and configuration

4. **CEF Sandbox errors**: If experiencing issues with the sandbox, you can disable it by setting `settings.no_sandbox = true;` in your initialization code

### Runtime Requirements:

When distributing your application, you'll need to include these CEF files alongside your executable:
- libcef.dll
- All files from the Resources directory
- locales directory (for internationalization)
- d3dcompiler_47.dll (sometimes needed)
- libglesv2.dll (sometimes needed)
- swiftshader directory (sometimes needed)