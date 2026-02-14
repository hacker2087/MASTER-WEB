#include "browser/tab_manager.h"
#include "browser/browser_window.h"
#include <iostream>
#include <sstream>

TabManager::TabManager(BrowserWindow* browser_window)
    : browser_window_(browser_window), active_tab_index_(-1)
{
    // Create the first tab by default
    CreateNewTab();
}

TabManager::~TabManager()
{
    tabs_.clear();
}

void TabManager::CreateNewTab(const std::string& url)
{
    CefWindowInfo window_info;
    CefBrowserSettings browser_settings;

    // Configure window info for the browser
    window_info.SetAsChild(browser_window_->GetHwnd(), CefRect(0, 0, 100, 100));

    // Create the browser
    CefRefPtr<CefBrowser> browser = CefBrowserHost::CreateBrowserSync(
        window_info,
        nullptr,  // We'll use the global client
        url,
        browser_settings,
        nullptr  // Extra info
    );

    if (browser) {
        // Add to our tabs vector
        int tab_index = static_cast<int>(tabs_.size());
        tabs_.push_back(std::make_unique<BrowserTab>(browser, "New Tab", url));
        
        // Add to tab control UI
        AddTabToControl(tab_index, "New Tab");
        
        // Switch to the new tab
        SwitchToTab(tab_index);
    }
}

void TabManager::CloseTab(int index)
{
    if (index < 0 || index >= static_cast<int>(tabs_.size())) {
        return;
    }

    // Remove from vector
    tabs_.erase(tabs_.begin() + index);
    
    // Remove from UI control
    RemoveTabFromControl(index);
    
    // Adjust active tab index if needed
    if (active_tab_index_ > index) {
        active_tab_index_--;
    } else if (active_tab_index_ == index) {
        // If we're closing the active tab, switch to the next one or the previous one
        if (tabs_.size() > 0) {
            if (index < static_cast<int>(tabs_.size())) {
                SwitchToTab(index);
            } else {
                SwitchToTab(static_cast<int>(tabs_.size()) - 1);
            }
        } else {
            active_tab_index_ = -1;
        }
    }
}

void TabManager::CloseCurrentTab()
{
    if (active_tab_index_ >= 0) {
        CloseTab(active_tab_index_);
    }
}

void TabManager::SwitchToTab(int index)
{
    if (index < 0 || index >= static_cast<int>(tabs_.size())) {
        return;
    }

    // Hide the current browser if there is one
    if (active_tab_index_ >= 0 && active_tab_index_ < static_cast<int>(tabs_.size())) {
        CefRefPtr<CefBrowser> old_browser = tabs_[active_tab_index_]->browser;
        if (old_browser) {
            HWND browser_hwnd = old_browser->GetHost()->GetWindowHandle();
            if (browser_hwnd) {
                ShowWindow(browser_hwnd, SW_HIDE);
            }
        }
    }

    // Update active tab index
    active_tab_index_ = index;

    // Show the new browser
    CefRefPtr<CefBrowser> new_browser = tabs_[index]->browser;
    if (new_browser) {
        HWND browser_hwnd = new_browser->GetHost()->GetWindowHandle();
        if (browser_hwnd) {
            // Resize and show the browser window
            RECT rcClient;
            GetClientRect(browser_window_->GetHwnd(), &rcClient);
            
            int toolbar_height = 40;
            int address_bar_height = 30;
            int status_bar_height = 20;
            int tab_control_height = 30;
            
            MoveWindow(browser_hwnd,
                      rcClient.left,
                      rcClient.top + toolbar_height + address_bar_height + tab_control_height + 15,
                      rcClient.right - rcClient.left,
                      rcClient.bottom - rcClient.top - toolbar_height - address_bar_height - tab_control_height - status_bar_height - 20,
                      TRUE);
            
            ShowWindow(browser_hwnd, SW_SHOW);
            SetFocus(browser_hwnd);
        }
    }

    // Update UI for the active tab
    UpdateUIForActiveTab();
}

void TabManager::UpdateTabInfo(int index, const std::string& title, const std::string& url)
{
    if (index < 0 || index >= static_cast<int>(tabs_.size())) {
        return;
    }

    tabs_[index]->title = title;
    tabs_[index]->url = url;

    // Update the tab control text
    TCITEM tcItem;
    tcItem.mask = TCIF_TEXT;
    std::wstring wtitle(title.begin(), title.end());
    tcItem.pszText = const_cast<LPWSTR>(wtitle.c_str());
    
    HWND tab_ctrl = browser_window_->GetHwnd(); // This needs to be the actual tab control handle
    if (tab_ctrl) {
        TabCtrl_SetItem(tab_ctrl, index, &tcItem);
    }
}

void TabManager::SetTabLoadingState(int index, bool isLoading)
{
    if (index < 0 || index >= static_cast<int>(tabs_.size())) {
        return;
    }

    tabs_[index]->isLoading = isLoading;
    
    // Update UI if this is the active tab
    if (index == active_tab_index_) {
        browser_window_->UpdateLoadingState(isLoading);
    }
}

CefRefPtr<CefBrowser> TabManager::GetActiveBrowser() const
{
    if (active_tab_index_ >= 0 && active_tab_index_ < static_cast<int>(tabs_.size())) {
        return tabs_[active_tab_index_]->browser;
    }
    return nullptr;
}

CefRefPtr<CefBrowser> TabManager::GetBrowserAt(int index) const
{
    if (index >= 0 && index < static_cast<int>(tabs_.size())) {
        return tabs_[index]->browser;
    }
    return nullptr;
}

void TabManager::Navigate(const std::string& url)
{
    CefRefPtr<CefBrowser> browser = GetActiveBrowser();
    if (browser) {
        CefRefPtr<CefFrame> frame = browser->GetMainFrame();
        frame->LoadURL(url);
    }
}

void TabManager::GoBack()
{
    CefRefPtr<CefBrowser> browser = GetActiveBrowser();
    if (browser && browser->CanGoBack()) {
        browser->GoBack();
    }
}

void TabManager::GoForward()
{
    CefRefPtr<CefBrowser> browser = GetActiveBrowser();
    if (browser && browser->CanGoForward()) {
        browser->GoForward();
    }
}

void TabManager::Reload()
{
    CefRefPtr<CefBrowser> browser = GetActiveBrowser();
    if (browser) {
        browser->Reload();
    }
}

void TabManager::Stop()
{
    CefRefPtr<CefBrowser> browser = GetActiveBrowser();
    if (browser) {
        browser->StopLoad();
    }
}

void TabManager::UpdateUIForActiveTab()
{
    if (active_tab_index_ < 0 || active_tab_index_ >= static_cast<int>(tabs_.size())) {
        return;
    }

    BrowserTab* tab = tabs_[active_tab_index_].get();
    
    // Update address bar
    std::wstring wurl(tab->url.begin(), tab->url.end());
    SetWindowText(browser_window_->GetHwnd(), wurl.c_str()); // This should be the address bar handle
    
    // Update navigation controls
    browser_window_->UpdateNavigationControls();
    
    // Update loading state
    browser_window_->UpdateLoadingState(tab->isLoading);
}

void TabManager::AddTabToControl(int index, const std::string& title)
{
    // Add the tab to the tab control UI
    TCITEM tcItem;
    tcItem.mask = TCIF_TEXT | TCIF_IMAGE;
    tcItem.iImage = -1;
    
    std::wstring wtitle(title.begin(), title.end());
    tcItem.pszText = const_cast<LPWSTR>(wtitle.c_str());
    
    HWND tab_ctrl = browser_window_->GetHwnd(); // This should be the actual tab control handle
    if (tab_ctrl) {
        TabCtrl_InsertItem(tab_ctrl, index, &tcItem);
    }
}

void TabManager::RemoveTabFromControl(int index)
{
    HWND tab_ctrl = browser_window_->GetHwnd(); // This should be the actual tab control handle
    if (tab_ctrl) {
        TabCtrl_DeleteItem(tab_ctrl, index);
    }
}