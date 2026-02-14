#pragma once
#include <include/cef_browser.h>
#include <vector>
#include <memory>
#include <string>

// Forward declaration
class BrowserWindow;

struct BrowserTab {
    CefRefPtr<CefBrowser> browser;
    std::string title;
    std::string url;
    bool isLoading;
    
    BrowserTab(CefRefPtr<CefBrowser> b, const std::string& t, const std::string& u) 
        : browser(b), title(t), url(u), isLoading(false) {}
};

// Manages multiple browser tabs
class TabManager
{
public:
    explicit TabManager(BrowserWindow* browser_window);
    ~TabManager();

    // Tab operations
    void CreateNewTab(const std::string& url = "https://www.google.com");
    void CloseTab(int index);
    void CloseCurrentTab();
    void SwitchToTab(int index);
    void UpdateTabInfo(int index, const std::string& title, const std::string& url);
    void SetTabLoadingState(int index, bool isLoading);

    // Getters
    int GetActiveTabIndex() const { return active_tab_index_; }
    int GetTabCount() const { return static_cast<int>(tabs_.size()); }
    CefRefPtr<CefBrowser> GetActiveBrowser() const;
    CefRefPtr<CefBrowser> GetBrowserAt(int index) const;

    // Navigation
    void Navigate(const std::string& url);
    void GoBack();
    void GoForward();
    void Reload();
    void Stop();

private:
    BrowserWindow* browser_window_;
    std::vector<std::unique_ptr<BrowserTab>> tabs_;
    int active_tab_index_;

    void UpdateUIForActiveTab();
    void AddTabToControl(int index, const std::string& title);
    void RemoveTabFromControl(int index);
};