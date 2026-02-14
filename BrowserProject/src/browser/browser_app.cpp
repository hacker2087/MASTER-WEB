#include "browser/browser_app.h"
#include <iostream>

BrowserApp::BrowserApp()
{
    // Constructor implementation
}

BrowserApp::~BrowserApp()
{
    // Destructor implementation
}

bool BrowserApp::OnBeforePopup(CefRefPtr<CefBrowser> browser,
                               CefRefPtr<CefFrame> frame,
                               const CefString& target_url,
                               const CefString& target_frame_name,
                               WindowOpenDisposition target_disposition,
                               bool user_gesture,
                               const CefPopupFeatures& popup_features,
                               CefWindowInfo& window_info,
                               CefRefPtr<CefClient>& client,
                               CefBrowserSettings& settings,
                               CefRefPtr<CefDictionaryValue>& extra_info,
                               bool* no_javascript_access)
{
    // Handle popup windows - typically we want to prevent popups
    // Return true to cancel the popup
    return true; // Cancel all popups
}

void BrowserApp::OnAfterCreated(CefRefPtr<CefBrowser> browser)
{
    // Add the browser to our list
    browser_list_.push_back(browser);
}

void BrowserApp::OnBeforeClose(CefRefPtr<CefBrowser> browser)
{
    // Remove the browser from our list
    auto it = std::find(browser_list_.begin(), browser_list_.end(), browser);
    if (it != browser_list_.end()) {
        browser_list_.erase(it);
    }
    
    // Close the main window when the last browser is closed
    if (browser_list_.empty()) {
        CefQuitMessageLoop();
    }
}

void BrowserApp::OnLoadStart(CefRefPtr<CefBrowser> browser,
                             CefRefPtr<CefFrame> frame,
                             TransitionType transition_type)
{
    // Load started - could update UI here
    if (frame->IsMain()) {
        // Only handle main frame events
        std::cout << "Loading started for URL: " << frame->GetURL().ToString() << std::endl;
    }
}

void BrowserApp::OnLoadEnd(CefRefPtr<CefBrowser> browser,
                           CefRefPtr<CefFrame> frame,
                           int httpStatusCode)
{
    // Load ended - could update UI here
    if (frame->IsMain()) {
        // Only handle main frame events
        std::cout << "Loading completed for URL: " << frame->GetURL().ToString() 
                  << " Status Code: " << httpStatusCode << std::endl;
    }
}

bool BrowserApp::OnConsoleMessage(CefRefPtr<CefBrowser> browser,
                                  cef_log_severity_t level,
                                  const CefString& message,
                                  const CefString& source,
                                  int line)
{
    // Log console messages to standard output
    std::string level_str;
    switch (level) {
        case LOGSEVERITY_DEBUG:
            level_str = "Debug";
            break;
        case LOGSEVERITY_INFO:
            level_str = "Info";
            break;
        case LOGSEVERITY_WARNING:
            level_str = "Warning";
            break;
        case LOGSEVERITY_ERROR:
            level_str = "Error";
            break;
        default:
            level_str = "Unknown";
            break;
    }
    
    std::cout << "CEF Console [" << level_str << "] " << message.ToString() 
              << " (" << source.ToString() << ":" << line << ")" << std::endl;
    
    return false; // Don't suppress console messages
}

void BrowserApp::OnTitleChange(CefRefPtr<CefBrowser> browser,
                               const CefString& title)
{
    // Update window title based on page title
    // This would be handled by the UI layer
    std::cout << "Page title changed to: " << title.ToString() << std::endl;
}

bool BrowserApp::OnBeforeBrowse(CefRefPtr<CefBrowser> browser,
                                CefRefPtr<CefFrame> frame,
                                CefRefPtr<CefRequest> request,
                                bool user_gesture,
                                bool is_redirect)
{
    // Called before a navigation occurs in the browser
    if (frame->IsMain()) {
        // Only handle main frame events
        std::cout << "Navigating to: " << request->GetURL().ToString() << std::endl;
    }
    
    return false; // Allow navigation
}