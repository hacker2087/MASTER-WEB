#include <windows.h>
#include <tchar.h>
#include <shellapi.h>
#include <include/cef_app.h>
#include <include/cef_sandbox_win.h>
#include "browser/browser_app.h"

// Entry point for Windows application
int APIENTRY _tWinMain(HINSTANCE hInstance,
                       HINSTANCE hPrevInstance,
                       LPTSTR lpCmdLine,
                       int nCmdShow)
{
    UNREFERENCED_PARAMETER(hPrevInstance);
    UNREFERENCED_PARAMETER(lpCmdLine);

    // Enable High-DPI awareness
    SetProcessDpiAwarenessContext(DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2);

    // Initialize the sandbox
    CefScopedSandboxInfo scoped_sandbox;
    CefMainArgs main_args(hInstance);

    // Create the main application object
    CefRefPtr<BrowserApp> app(new BrowserApp);

    // Execute the sub-process or the browser process
    int exit_code = CefExecuteProcess(main_args, app.get(), scoped_sandbox.sandbox_info());
    if (exit_code >= 0) {
        // The sub-process has completed, exit
        return exit_code;
    }

    // Populate the settings
    CefSettings settings;
    settings.no_sandbox = true;
    settings.windowless_rendering_enabled = false; // Use off-screen rendering
    settings.command_line_args_disabled = false;

    // Initialize CEF
    CefInitialize(main_args, settings, app.get(), scoped_sandbox.sandbox_info());

    // Run the CEF message loop
    CefRunMessageLoop();

    // Shut down CEF
    CefShutdown();

    return 0;
}