#pragma once
#include <string>
#include <windows.h>

namespace Helpers {
    // String conversion utilities
    std::wstring StringToWideString(const std::string& str);
    std::string WideStringToString(const std::wstring& wstr);
    
    // Path utilities
    std::string GetExecutableDirectory();
    std::string CombinePaths(const std::string& path1, const std::string& path2);
    
    // File utilities
    bool FileExists(const std::string& filepath);
    bool DirectoryExists(const std::string& dirpath);
    bool CreateDirectoryRecursive(const std::string& dirpath);
    
    // URL utilities
    std::string NormalizeUrl(const std::string& url);
    bool IsValidUrl(const std::string& url);
    
    // System utilities
    int GetDpiForWindow(HWND hwnd);
    void CenterWindowOnScreen(HWND hwnd, int width, int height);
    
    // Logging utilities
    void LogMessage(const std::string& message);
    void LogError(const std::string& error);
}