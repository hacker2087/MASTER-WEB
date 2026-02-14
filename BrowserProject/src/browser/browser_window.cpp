#include "browser/browser_window.h"
#include "browser/tab_manager.h"
#include <commctrl.h>
#include <uxtheme.h>
#include <vsstyle.h>
#include <vssym32.h>
#include <string>
#include <sstream>

// Global instance for WndProc
static BrowserWindow* g_browser_window = nullptr;

BrowserWindow::BrowserWindow() 
    : hwnd_(nullptr), 
      hwnd_toolbar_(nullptr), 
      hwnd_address_bar_(nullptr), 
      hwnd_tab_control_(nullptr), 
      hwnd_status_bar_(nullptr), 
      hwnd_progress_bar_(nullptr),
      current_browser_(nullptr),
      tab_manager_(nullptr),
      width_(1024),
      height_(768),
      dpi_scale_(1)
{
    g_browser_window = this;
    tab_manager_ = new TabManager(this);
}

BrowserWindow::~BrowserWindow()
{
    delete tab_manager_;
    g_browser_window = nullptr;
}

bool BrowserWindow::CreateMainWindow()
{
    // Register the window class
    const wchar_t CLASS_NAME[] = L"NativeBrowserClass";

    WNDCLASS wc = {};
    wc.lpfnWndProc = BrowserWindow::WndProc;
    wc.hInstance = GetModuleHandle(nullptr);
    wc.lpszClassName = CLASS_NAME;
    wc.hIcon = LoadIcon(nullptr, IDI_APPLICATION);
    wc.hCursor = LoadCursor(nullptr, IDC_ARROW);
    wc.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
    wc.style = CS_HREDRAW | CS_VREDRAW;

    RegisterClass(&wc);

    // Calculate window size accounting for DPI
    HDC screen = GetDC(nullptr);
    int dpi = GetDeviceCaps(screen, LOGPIXELSX);
    ReleaseDC(nullptr, screen);
    dpi_scale_ = dpi / 96; // 96 is the base DPI
    
    int scaled_width = width_ * dpi_scale_;
    int scaled_height = height_ * dpi_scale_;

    // Create the window
    hwnd_ = CreateWindowEx(
        0,
        CLASS_NAME,
        L"Native CEF Browser",
        WS_OVERLAPPEDWINDOW,
        CW_USEDEFAULT, CW_USEDEFAULT, 
        scaled_width, scaled_height,
        nullptr,
        nullptr,
        GetModuleHandle(nullptr),
        nullptr
    );

    if (!hwnd_) {
        return false;
    }

    // Create UI elements
    CreateUIElements();

    // Show the window
    ShowWindow(hwnd_, SW_SHOW);
    UpdateWindow(hwnd_);

    return true;
}

void BrowserWindow::CreateUIElements()
{
    // Create toolbar
    hwnd_toolbar_ = CreateWindowEx(
        0, 
        TOOLBARCLASSNAME, 
        nullptr,
        WS_CHILD | WS_VISIBLE | TBSTYLE_FLAT | TBSTYLE_TOOLTIPS | CCS_NODIVIDER | CCS_NOPARENTALIGN,
        0, 0, 0, 0,
        hwnd_,
        (HMENU)0,
        GetModuleHandle(nullptr),
        nullptr
    );

    // Add buttons to toolbar
    SendMessage(hwnd_toolbar_, TB_BUTTONSTRUCTSIZE, (WPARAM)sizeof(TBBUTTON), 0);

    TBBUTTON tbButtons[6];
    
    // Back button
    tbButtons[0].iBitmap = 0;
    tbButtons[0].idCommand = ID_BACK_BUTTON;
    tbButtons[0].fsState = TBSTATE_ENABLED;
    tbButtons[0].fsStyle = BTNS_BUTTON;
    tbButtons[0].dwData = 0;
    tbButtons[0].iString = 0;

    // Forward button
    tbButtons[1].iBitmap = 1;
    tbButtons[1].idCommand = ID_FORWARD_BUTTON;
    tbButtons[1].fsState = TBSTATE_ENABLED;
    tbButtons[1].fsStyle = BTNS_BUTTON;
    tbButtons[1].dwData = 0;
    tbButtons[1].iString = 0;

    // Refresh button
    tbButtons[2].iBitmap = 2;
    tbButtons[2].idCommand = ID_REFRESH_BUTTON;
    tbButtons[2].fsState = TBSTATE_ENABLED;
    tbButtons[2].fsStyle = BTNS_BUTTON;
    tbButtons[2].dwData = 0;
    tbButtons[2].iString = 0;

    // Stop button
    tbButtons[3].iBitmap = 3;
    tbButtons[3].idCommand = ID_STOP_BUTTON;
    tbButtons[3].fsState = TBSTATE_ENABLED;
    tbButtons[3].fsStyle = BTNS_BUTTON;
    tbButtons[3].dwData = 0;
    tbButtons[3].iString = 0;

    // New tab button
    tbButtons[4].iBitmap = 4;
    tbButtons[4].idCommand = ID_NEW_TAB_BUTTON;
    tbButtons[4].fsState = TBSTATE_ENABLED;
    tbButtons[4].fsStyle = BTNS_BUTTON;
    tbButtons[4].dwData = 0;
    tbButtons[4].iString = 0;

    // Close tab button
    tbButtons[5].iBitmap = 5;
    tbButtons[5].idCommand = ID_CLOSE_TAB_BUTTON;
    tbButtons[5].fsState = TBSTATE_ENABLED;
    tbButtons[5].fsStyle = BTNS_BUTTON;
    tbButtons[5].dwData = 0;
    tbButtons[5].iString = 0;

    SendMessage(hwnd_toolbar_, TB_ADDBUTTONS, (WPARAM)6, (LPARAM)&tbButtons);
    SendMessage(hwnd_toolbar_, TB_AUTOSIZE, 0, 0);

    // Create address bar
    hwnd_address_bar_ = CreateWindow(
        L"EDIT", 
        L"https://www.google.com",
        WS_CHILD | WS_VISIBLE | WS_BORDER | ES_AUTOHSCROLL,
        0, 0, 0, 0,
        hwnd_,
        (HMENU)ID_ADDRESS_BAR,
        GetModuleHandle(nullptr),
        nullptr
    );

    // Create tab control
    hwnd_tab_control_ = CreateWindow(
        WC_TABCONTROL,
        nullptr,
        WS_CHILD | WS_VISIBLE | WS_CLIPSIBLINGS,
        0, 0, 0, 0,
        hwnd_,
        nullptr,
        GetModuleHandle(nullptr),
        nullptr
    );

    // Create status bar
    hwnd_status_bar_ = CreateWindow(
        STATUSCLASSNAME,
        nullptr,
        WS_CHILD | WS_VISIBLE,
        0, 0, 0, 0,
        hwnd_,
        nullptr,
        GetModuleHandle(nullptr),
        nullptr
    );

    // Create progress bar
    hwnd_progress_bar_ = CreateWindow(
        PROGRESS_CLASS,
        nullptr,
        WS_CHILD | WS_VISIBLE,
        0, 0, 0, 0,
        hwnd_,
        nullptr,
        GetModuleHandle(nullptr),
        nullptr
    );

    // Initially hide progress bar
    ShowWindow(hwnd_progress_bar_, SW_HIDE);

    // Create the initial tab
    NewTab();
}

void BrowserWindow::ResizeChildWindows()
{
    RECT rcClient;
    GetClientRect(hwnd_, &rcClient);

    // Calculate positions and sizes
    int toolbar_height = 40;
    int address_bar_height = 30;
    int status_bar_height = 20;
    int tab_control_height = 30;

    // Toolbar
    MoveWindow(hwnd_toolbar_, 
               rcClient.left, 
               rcClient.top, 
               rcClient.right - rcClient.left, 
               toolbar_height, 
               TRUE);

    // Address bar - position below toolbar
    MoveWindow(hwnd_address_bar_, 
               rcClient.left + 100, 
               rcClient.top + toolbar_height + 5, 
               rcClient.right - rcClient.left - 200, 
               address_bar_height, 
               TRUE);

    // Tab control - position below address bar
    MoveWindow(hwnd_tab_control_, 
               rcClient.left, 
               rcClient.top + toolbar_height + address_bar_height + 10, 
               rcClient.right - rcClient.left, 
               tab_control_height, 
               TRUE);

    // Status bar
    MoveWindow(hwnd_status_bar_, 
               rcClient.left, 
               rcClient.bottom - status_bar_height, 
               rcClient.right - rcClient.left, 
               status_bar_height, 
               TRUE);

    // Progress bar - just above status bar
    MoveWindow(hwnd_progress_bar_, 
               rcClient.left, 
               rcClient.bottom - status_bar_height - 5, 
               rcClient.right - rcClient.left, 
               3, 
               TRUE);

    // Position browser window in remaining space
    if (current_browser_) {
        HWND browser_hwnd = current_browser_->GetHost()->GetWindowHandle();
        if (browser_hwnd) {
            MoveWindow(browser_hwnd,
                       rcClient.left,
                       rcClient.top + toolbar_height + address_bar_height + tab_control_height + 15,
                       rcClient.right - rcClient.left,
                       rcClient.bottom - rcClient.top - toolbar_height - address_bar_height - tab_control_height - status_bar_height - 20,
                       TRUE);
        }
    }
}

LRESULT CALLBACK BrowserWindow::WndProc(HWND hwnd, UINT message, WPARAM wParam, LPARAM lParam)
{
    switch (message)
    {
    case WM_CREATE:
        break;

    case WM_SIZE:
        if (g_browser_window) {
            g_browser_window->ResizeChildWindows();
        }
        return 0;

    case WM_COMMAND:
    {
        int wmId = LOWORD(wParam);
        int wmEvent = HIWORD(wParam);

        switch (wmId)
        {
        case ID_BACK_BUTTON:
            if (g_browser_window && g_browser_window->GetCurrentBrowser()) {
                g_browser_window->GoBack();
            }
            break;

        case ID_FORWARD_BUTTON:
            if (g_browser_window && g_browser_window->GetCurrentBrowser()) {
                g_browser_window->GoForward();
            }
            break;

        case ID_REFRESH_BUTTON:
            if (g_browser_window && g_browser_window->GetCurrentBrowser()) {
                g_browser_window->Reload();
            }
            break;

        case ID_STOP_BUTTON:
            if (g_browser_window && g_browser_window->GetCurrentBrowser()) {
                g_browser_window->Stop();
            }
            break;

        case ID_ADDRESS_BAR:
            if (wmEvent == EN_RETURN) {
                if (g_browser_window) {
                    HWND hwndEdit = (HWND)lParam;
                    wchar_t buffer[1024];
                    GetWindowText(hwndEdit, buffer, 1024);
                    
                    std::wstring wide_url(buffer);
                    std::string url(wide_url.begin(), wide_url.end());
                    
                    g_browser_window->Navigate(url);
                }
            }
            break;

        case ID_NEW_TAB_BUTTON:
            if (g_browser_window) {
                g_browser_window->NewTab();
            }
            break;

        case ID_CLOSE_TAB_BUTTON:
            if (g_browser_window) {
                g_browser_window->CloseCurrentTab();
            }
            break;

        default:
            return DefWindowProc(hwnd, message, wParam, lParam);
        }
        break;
    }

    case WM_NOTIFY:
    {
        LPNMHDR pnmh = (LPNMHDR)lParam;
        if (pnmh->hwndFrom == g_browser_window->hwnd_tab_control_) {
            if (pnmh->code == TCN_SELCHANGE) {
                // Tab selection changed
                int selected_tab = TabCtrl_GetCurSel(g_browser_window->hwnd_tab_control_);
                if (g_browser_window) {
                    g_browser_window->SwitchToTab(selected_tab);
                }
            }
        }
        break;
    }

    case WM_DESTROY:
        PostQuitMessage(0);
        break;

    default:
        return DefWindowProc(hwnd, message, wParam, lParam);
    }
    return 0;
}

CefRefPtr<CefBrowser> BrowserWindow::GetCurrentBrowser() const
{
    return current_browser_;
}

void BrowserWindow::Navigate(const std::string& url)
{
    if (current_browser_) {
        CefRefPtr<CefFrame> frame = current_browser_->GetMainFrame();
        frame->LoadURL(url);
    }
}

void BrowserWindow::GoBack()
{
    if (current_browser_ && current_browser_->CanGoBack()) {
        current_browser_->GoBack();
    }
}

void BrowserWindow::GoForward()
{
    if (current_browser_ && current_browser_->CanGoForward()) {
        current_browser_->GoForward();
    }
}

void BrowserWindow::Reload()
{
    if (current_browser_) {
        current_browser_->Reload();
    }
}

void BrowserWindow::Stop()
{
    if (current_browser_) {
        current_browser_->StopLoad();
    }
}

void BrowserWindow::NewTab()
{
    if (tab_manager_) {
        tab_manager_->CreateNewTab();
    }
}

void BrowserWindow::CloseCurrentTab()
{
    if (tab_manager_) {
        tab_manager_->CloseCurrentTab();
    }
}

void BrowserWindow::SwitchToTab(int index)
{
    if (tab_manager_) {
        tab_manager_->SwitchToTab(index);
    }
}

void BrowserWindow::UpdateAddressBar()
{
    if (current_browser_) {
        CefRefPtr<CefFrame> frame = current_browser_->GetMainFrame();
        std::string url = frame->GetURL().ToString();
        
        std::wstring wurl(url.begin(), url.end());
        SetWindowText(hwnd_address_bar_, wurl.c_str());
    }
}

void BrowserWindow::UpdateNavigationControls()
{
    bool can_go_back = current_browser_ ? current_browser_->CanGoBack() : false;
    bool can_go_forward = current_browser_ ? current_browser_->CanGoForward() : false;
    
    // Enable/disable toolbar buttons based on navigation capability
    SendMessage(hwnd_toolbar_, TB_ENABLEBUTTON, ID_BACK_BUTTON, MAKELONG(can_go_back, 0));
    SendMessage(hwnd_toolbar_, TB_ENABLEBUTTON, ID_FORWARD_BUTTON, MAKELONG(can_go_forward, 0));
}

void BrowserWindow::UpdateLoadingState(bool isLoading)
{
    if (isLoading) {
        ShowWindow(hwnd_progress_bar_, SW_SHOW);
    } else {
        ShowWindow(hwnd_progress_bar_, SW_HIDE);
    }
}