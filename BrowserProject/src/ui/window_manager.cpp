#include "ui/window_manager.h"
#include <iostream>

WindowManager::WindowManager()
{
    // Load settings
    settings_manager_.LoadSettings();
}

WindowManager::~WindowManager()
{
    // Close all windows
    CloseAllWindows();
}

BrowserWindow* WindowManager::CreateBrowserWindow()
{
    BrowserWindow* window = new BrowserWindow();
    if (window->CreateMainWindow()) {
        browser_windows_.push_back(window);
        return window;
    } else {
        delete window;
        return nullptr;
    }
}

void WindowManager::CloseBrowserWindow(BrowserWindow* window)
{
    if (!window) return;

    auto it = std::find(browser_windows_.begin(), browser_windows_.end(), window);
    if (it != browser_windows_.end()) {
        delete *it;
        browser_windows_.erase(it);
    }
}

void WindowManager::CloseAllWindows()
{
    for (auto window : browser_windows_) {
        delete window;
    }
    browser_windows_.clear();
}

BrowserWindow* WindowManager::GetMainWindow() const
{
    if (!browser_windows_.empty()) {
        return browser_windows_[0];  // First window is considered main
    }
    return nullptr;
}

std::vector<BrowserWindow*> WindowManager::GetAllWindows() const
{
    return browser_windows_;
}

void WindowManager::FocusWindow(BrowserWindow* window)
{
    if (window) {
        SetForegroundWindow(window->GetHwnd());
        SetFocus(window->GetHwnd());
    }
}

void WindowManager::UpdateAllWindowsFromSettings()
{
    int window_width = settings_manager_.GetInt(SettingsManager::kWindowSizeX, 1024);
    int window_height = settings_manager_.GetInt(SettingsManager::kWindowSizeY, 768);

    for (auto window : browser_windows_) {
        if (window) {
            // Resize window according to settings
            SetWindowPos(
                window->GetHwnd(),
                NULL,
                0, 0,
                window_width,
                window_height,
                SWP_NOMOVE | SWP_NOZORDER
            );
        }
    }
}