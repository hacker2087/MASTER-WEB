#pragma once
#include <include/cef_download_handler.h>
#include <include/cef_download_item.h>
#include <string>
#include <vector>
#include <mutex>

// Represents a single download item
struct DownloadItem {
    int64 id;
    std::string url;
    std::string filename;
    std::string mimeType;
    int64 totalBytes;
    int64 receivedBytes;
    int percentageComplete;
    bool isInProgress;
    bool isComplete;
    bool isCancelled;
    std::string startTime;
    std::string endTime;
    
    DownloadItem(int64 download_id, const std::string& download_url) 
        : id(download_id), 
          url(download_url), 
          totalBytes(0), 
          receivedBytes(0), 
          percentageComplete(0),
          isInProgress(false),
          isComplete(false),
          isCancelled(false) {}
};

// Handles downloads in the browser
class DownloadManager : public CefDownloadHandler
{
public:
    DownloadManager();
    ~DownloadManager();

    // CefDownloadHandler methods
    void OnBeforeDownload(CefRefPtr<CefBrowser> browser,
                         CefRefPtr<CefDownloadItem> download_item,
                         const CefString& suggested_name,
                         CefRefPtr<CefBeforeDownloadCallback> callback) override;

    void OnDownloadUpdated(CefRefPtr<CefBrowser> browser,
                          CefRefPtr<CefDownloadItem> download_item,
                          CefRefPtr<CefDownloadItemCallback> callback) override;

    // Public methods
    std::vector<DownloadItem> GetDownloads() const;
    DownloadItem GetDownloadById(int64 id) const;
    void CancelDownload(int64 id);
    void PauseDownload(int64 id);
    void ResumeDownload(int64 id);
    void ClearCompletedDownloads();

    // Get download statistics
    int GetActiveDownloadCount() const;
    int GetTotalDownloadCount() const;

private:
    mutable std::mutex downloads_mutex_;
    std::vector<DownloadItem> downloads_;
    int64 next_download_id_;

    IMPLEMENT_REFCOUNTING(DownloadManager);
};