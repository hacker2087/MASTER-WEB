#pragma once
#include <windows.h>
#include "../browser/browser_window.h"
#include "../core/settings_manager.h"
#include <vector>

// Manages multiple browser windows
class WindowManager
{
public:
    WindowManager();
    ~WindowManager();

    // Create a new browser window
    BrowserWindow* CreateBrowserWindow();

    // Close a specific window
    void CloseBrowserWindow(BrowserWindow* window);

    // Close all windows
    void CloseAllWindows();

    // Get the main window
    BrowserWindow* GetMainWindow() const;

    // Get all windows
    std::vector<BrowserWindow*> GetAllWindows() const;

    // Focus a specific window
    void FocusWindow(BrowserWindow* window);

    // Update all windows based on settings
    void UpdateAllWindowsFromSettings();

private:
    std::vector<BrowserWindow*> browser_windows_;
    SettingsManager settings_manager_;
};