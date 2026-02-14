# Native CEF Web Browser

A production-quality native Windows web browser built with C++ and Chromium Embedded Framework (CEF).

## Features
- Tabbed browsing interface
- Address bar with navigation controls
- Download manager
- Settings panel
- Incognito mode
- Bookmark system
- Developer tools integration

## Architecture Overview
- Native Win32 UI
- CEF integration for rendering
- Modular component design
- Modern Windows 11 styling

## Build Requirements
- Visual Studio 2019 or later
- CMake 3.15+
- CEF binaries
- Windows SDK

## Project Structure
```
BrowserProject/
├── src/
│   ├── main.cpp
│   ├── browser/
│   │   ├── browser_app.cpp
│   │   ├── browser_window.cpp
│   │   └── tab_manager.cpp
│   ├── ui/
│   │   ├── window_manager.cpp
│   │   └── controls.cpp
│   ├── core/
│   │   ├── settings_manager.cpp
│   │   └── download_manager.cpp
│   └── utils/
│       └── helpers.cpp
├── include/
│   ├── browser/
│   ├── ui/
│   └── core/
├── resources/
│   └── icons/
├── cmake/
└── third_party/
    └── cef/
```