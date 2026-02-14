#include <windows.h>
#include <tchar.h>
#include <shellapi.h>
#include <include/cef_app.h>
#include <include/cef_sandbox_win.h>
#include <iostream>

// Simple test browser window
LRESULT CALLBACK WndProc(HWND hwnd, UINT msg, WPARAM wParam, LPARAM lParam) {
    switch(msg) {
        case WM_DESTROY:
            PostQuitMessage(0);
            return 0;
    }
    return DefWindowProc(hwnd, msg, wParam, lParam);
}

int main() {
    // Initialize CEF
    CefMainArgs main_args(GetModuleHandle(NULL));
    
    CefSettings settings;
    settings.no_sandbox = true;
    settings.windowless_rendering_enabled = false;
    
    CefRefPtr<CefApp> app;
    CefInitialize(main_args, settings, app.get(), NULL);
    
    // Create a simple window to verify the framework works
    WNDCLASSEX wc = {};
    wc.cbSize = sizeof(WNDCLASSEX);
    wc.lpfnWndProc = WndProc;
    wc.hInstance = GetModuleHandle(NULL);
    wc.lpszClassName = _T("TestBrowser");
    wc.hIcon = LoadIcon(NULL, IDI_APPLICATION);
    wc.hCursor = LoadCursor(NULL, IDC_ARROW);
    wc.hbrBackground = (HBRUSH)(COLOR_WINDOW + 1);
    
    RegisterClassEx(&wc);
    
    HWND hwnd = CreateWindow(
        _T("TestBrowser"),
        _T("Native CEF Browser - Test"),
        WS_OVERLAPPEDWINDOW,
        CW_USEDEFAULT, CW_USEDEFAULT, 1024, 768,
        NULL, NULL, GetModuleHandle(NULL), NULL
    );
    
    if(hwnd) {
        ShowWindow(hwnd, SW_SHOW);
        UpdateWindow(hwnd);
        
        MSG msg;
        while(GetMessage(&msg, NULL, 0, 0)) {
            TranslateMessage(&msg);
            DispatchMessage(&msg);
        }
    }
    
    // Shutdown CEF
    CefShutdown();
    
    return 0;
}