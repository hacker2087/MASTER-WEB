#include "utils/helpers.h"
#include <shlwapi.h>
#include <shlobj.h>
#include <fstream>
#include <algorithm>
#include <cctype>
#include <iostream>

#pragma comment(lib, "shlwapi.lib")

namespace Helpers {

std::wstring StringToWideString(const std::string& str)
{
    if (str.empty()) return std::wstring();
    
    int size_needed = MultiByteToWideChar(CP_UTF8, 0, &str[0], (int)str.size(), NULL, 0);
    std::wstring wstr(size_needed, 0);
    MultiByteToWideChar(CP_UTF8, 0, &str[0], (int)str.size(), &wstr[0], size_needed);
    return wstr;
}

std::string WideStringToString(const std::wstring& wstr)
{
    if (wstr.empty()) return std::string();
    
    int size_needed = WideCharToMultiByte(CP_UTF8, 0, &wstr[0], (int)wstr.size(), NULL, 0, NULL, NULL);
    std::string str(size_needed, 0);
    WideCharToMultiByte(CP_UTF8, 0, &wstr[0], (int)wstr.size(), &str[0], size_needed, NULL, NULL);
    return str;
}

std::string GetExecutableDirectory()
{
    wchar_t path[MAX_PATH];
    GetModuleFileNameW(NULL, path, MAX_PATH);
    PathRemoveFileSpecW(path);
    return WideStringToString(std::wstring(path));
}

std::string CombinePaths(const std::string& path1, const std::string& path2)
{
    std::wstring wpath1 = StringToWideString(path1);
    std::wstring wpath2 = StringToWideString(path2);
    
    wchar_t combined[MAX_PATH];
    lstrcpyW(combined, wpath1.c_str());
    PathAppendW(combined, wpath2.c_str());
    
    return WideStringToString(std::wstring(combined));
}

bool FileExists(const std::string& filepath)
{
    DWORD attrib = GetFileAttributesA(filepath.c_str());
    return (attrib != INVALID_FILE_ATTRIBUTES && !(attrib & FILE_ATTRIBUTE_DIRECTORY));
}

bool DirectoryExists(const std::string& dirpath)
{
    DWORD attrib = GetFileAttributesA(dirpath.c_str());
    return (attrib != INVALID_FILE_ATTRIBUTES && (attrib & FILE_ATTRIBUTE_DIRECTORY));
}

bool CreateDirectoryRecursive(const std::string& dirpath)
{
    std::string path = dirpath;
    std::replace(path.begin(), path.end(), '/', '\\');
    
    std::string current_path = "";
    size_t pos = 0;
    std::string token;
    
    // Handle absolute paths
    if (path.length() > 3 && path[1] == ':' && path[2] == '\\') {
        current_path = path.substr(0, 3); // Drive letter + colon + backslash
        pos = 3;
    } else if (path[0] == '\\') {
        current_path = "\\";
        pos = 1;
    }
    
    while ((pos = path.find('\\', pos)) != std::string::npos) {
        token = path.substr(0, pos);
        if (!token.empty() && !DirectoryExists(token)) {
            if (!CreateDirectoryA(token.c_str(), NULL)) {
                return false;
            }
        }
        pos++;
    }
    
    // Create the final directory if it doesn't exist
    if (!DirectoryExists(path)) {
        return CreateDirectoryA(path.c_str(), NULL);
    }
    
    return true;
}

std::string NormalizeUrl(const std::string& url)
{
    std::string result = url;
    
    // Remove leading/trailing whitespace
    result.erase(result.begin(), std::find_if(result.begin(), result.end(), [](unsigned char ch) {
        return !std::isspace(ch);
    }));
    result.erase(std::find_if(result.rbegin(), result.rend(), [](unsigned char ch) {
        return !std::isspace(ch);
    }).base(), result.end());
    
    // Check if it already has a protocol
    if (result.find("://") != std::string::npos) {
        return result;
    }
    
    // If it looks like a domain, prepend https://
    if (result.find('.') != std::string::npos && 
        result.find(' ') == std::string::npos) {
        return "https://" + result;
    }
    
    // Otherwise, treat as search query or return as is
    return result;
}

bool IsValidUrl(const std::string& url)
{
    // Basic URL validation
    if (url.empty()) {
        return false;
    }
    
    // Must contain at least one dot for domain names
    if (url.find("http://") == 0 || url.find("https://") == 0) {
        return url.find('.', url.find("://") + 3) != std::string::npos;
    }
    
    // If no protocol, assume it should have a domain-like structure
    return url.find('.') != std::string::npos && url.find(' ') == std::string::npos;
}

int GetDpiForWindow(HWND hwnd)
{
    // For older Windows versions, fallback to screen DPI
    HDC hdc = GetDC(hwnd);
    int dpi = GetDeviceCaps(hdc, LOGPIXELSX);
    ReleaseDC(hwnd, hdc);
    return dpi;
}

void CenterWindowOnScreen(HWND hwnd, int width, int height)
{
    // Get screen dimensions
    int screenWidth = GetSystemMetrics(SM_CXSCREEN);
    int screenHeight = GetSystemMetrics(SM_CYSCREEN);
    
    // Calculate centered position
    int x = (screenWidth - width) / 2;
    int y = (screenHeight - height) / 2;
    
    // Apply position
    SetWindowPos(hwnd, NULL, x, y, width, height, SWP_NOZORDER | SWP_NOACTIVATE);
}

void LogMessage(const std::string& message)
{
    // In a real application, you might write to a log file
    std::cout << "[INFO] " << message << std::endl;
}

void LogError(const std::string& error)
{
    // In a real application, you might write to an error log file
    std::cerr << "[ERROR] " << error << std::endl;
}

} // namespace Helpers