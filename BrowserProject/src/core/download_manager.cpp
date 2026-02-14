#include "core/download_manager.h"
#include <ctime>
#include <iomanip>
#include <sstream>

DownloadManager::DownloadManager() : next_download_id_(1)
{
}

DownloadManager::~DownloadManager()
{
}

void DownloadManager::OnBeforeDownload(CefRefPtr<CefBrowser> browser,
                                     CefRefPtr<CefDownloadItem> download_item,
                                     const CefString& suggested_name,
                                     CefRefPtr<CefBeforeDownloadCallback> callback)
{
    // Acquire lock
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    
    // Create a new download item
    DownloadItem item(next_download_id_++, download_item->GetURL().ToString());
    item.filename = suggested_name.ToString();
    item.totalBytes = download_item->GetTotalBytes();
    item.mimeType = download_item->GetMimeType().ToString();
    item.isInProgress = true;
    
    // Generate start time
    std::time_t now = std::time(nullptr);
    std::stringstream ss;
    ss << std::put_time(std::localtime(&now), "%Y-%m-%d %H:%M:%S");
    item.startTime = ss.str();
    
    // Add to our list
    downloads_.push_back(item);
    
    // Get default download path (in a real app, this would come from settings)
    std::string download_path = "./downloads/" + item.filename;
    
    // Continue the download
    callback->Continue(download_path, false);  // false means don't show dialog
}

void DownloadManager::OnDownloadUpdated(CefRefPtr<CefBrowser> browser,
                                      CefRefPtr<CefDownloadItem> download_item,
                                      CefRefPtr<CefDownloadItemCallback> callback)
{
    // Acquire lock
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    
    // Find the download in our list
    for (auto& item : downloads_) {
        if (item.id == download_item->GetId()) {
            // Update download information
            item.receivedBytes = download_item->GetReceivedBytes();
            item.totalBytes = download_item->GetTotalBytes();
            
            if (item.totalBytes > 0) {
                item.percentageComplete = static_cast<int>((item.receivedBytes * 100) / item.totalBytes);
            } else {
                item.percentageComplete = 0;
            }
            
            item.isInProgress = !download_item->IsComplete() && !download_item->IsCanceled();
            item.isComplete = download_item->IsComplete();
            item.isCancelled = download_item->IsCanceled();
            
            // If download is complete, set end time
            if (item.isComplete && item.endTime.empty()) {
                std::time_t now = std::time(nullptr);
                std::stringstream ss;
                ss << std::put_time(std::localtime(&now), "%Y-%m-%d %H:%M:%S");
                item.endTime = ss.str();
            }
            
            break;
        }
    }
}

std::vector<DownloadItem> DownloadManager::GetDownloads() const
{
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    return downloads_;
}

DownloadItem DownloadManager::GetDownloadById(int64 id) const
{
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    for (const auto& item : downloads_) {
        if (item.id == id) {
            return item;
        }
    }
    
    // Return an empty download item if not found
    return DownloadItem(-1, "");
}

void DownloadManager::CancelDownload(int64 id)
{
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    
    for (auto& item : downloads_) {
        if (item.id == id) {
            item.isCancelled = true;
            item.isInProgress = false;
            break;
        }
    }
}

void DownloadManager::PauseDownload(int64 id)
{
    // Note: CEF doesn't directly support pausing downloads
    // This is a placeholder for future implementation
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    
    for (auto& item : downloads_) {
        if (item.id == id) {
            // In a real implementation, we would pause the download
            break;
        }
    }
}

void DownloadManager::ResumeDownload(int64 id)
{
    // Note: CEF doesn't directly support resuming downloads
    // This is a placeholder for future implementation
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    
    for (auto& item : downloads_) {
        if (item.id == id) {
            // In a real implementation, we would resume the download
            break;
        }
    }
}

void DownloadManager::ClearCompletedDownloads()
{
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    
    auto it = downloads_.begin();
    while (it != downloads_.end()) {
        if (it->isComplete || it->isCancelled) {
            it = downloads_.erase(it);
        } else {
            ++it;
        }
    }
}

int DownloadManager::GetActiveDownloadCount() const
{
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    int count = 0;
    for (const auto& item : downloads_) {
        if (item.isInProgress) {
            count++;
        }
    }
    return count;
}

int DownloadManager::GetTotalDownloadCount() const
{
    std::lock_guard<std::mutex> lock(downloads_mutex_);
    return static_cast<int>(downloads_.size());
}