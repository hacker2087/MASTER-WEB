#pragma once
#include <windows.h>
#include <include/cef_browser.h>
#include <string>

// Forward declaration
class TabManager;

// Represents a single browser window with tabs
class BrowserWindow
{
public:
    BrowserWindow();
    ~BrowserWindow();

    // Create the main window
    bool CreateMainWindow();

    // Accessors
    HWND GetHwnd() const { return hwnd_; }
    CefRefPtr<CefBrowser> GetCurrentBrowser() const;

    // Navigation methods
    void Navigate(const std::string& url);
    void GoBack();
    void GoForward();
    void Reload();
    void Stop();

    // Tab management
    void NewTab();
    void CloseCurrentTab();
    void SwitchToTab(int index);

    // UI updates
    void UpdateAddressBar();
    void UpdateNavigationControls();
    void UpdateLoadingState(bool isLoading);

private:
    static LRESULT CALLBACK WndProc(HWND hwnd, UINT message, WPARAM wParam, LPARAM lParam);
    void CreateUIElements();
    void ResizeChildWindows();

    HWND hwnd_;
    HWND hwnd_toolbar_;
    HWND hwnd_address_bar_;
    HWND hwnd_tab_control_;
    HWND hwnd_status_bar_;
    HWND hwnd_progress_bar_;

    CefRefPtr<CefBrowser> current_browser_;
    TabManager* tab_manager_;

    // Window dimensions
    int width_;
    int height_;
    int dpi_scale_;

    // Resource IDs
    static const int ID_BACK_BUTTON = 1001;
    static const int ID_FORWARD_BUTTON = 1002;
    static const int ID_REFRESH_BUTTON = 1003;
    static const int ID_STOP_BUTTON = 1004;
    static const int ID_ADDRESS_BAR = 1005;
    static const int ID_NEW_TAB_BUTTON = 1006;
    static const int ID_CLOSE_TAB_BUTTON = 1007;
};