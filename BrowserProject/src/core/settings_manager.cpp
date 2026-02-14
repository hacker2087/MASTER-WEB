#include "core/settings_manager.h"
#include <fstream>
#include <sstream>
#include <iostream>
#include <algorithm>

// Define default keys
const char* SettingsManager::kDefaultHomepage = "default_homepage";
const char* SettingsManager::kEnableJavascript = "enable_javascript";
const char* SettingsManager::kEnableImages = "enable_images";
const char* SettingsManager::kEnablePlugins = "enable_plugins";
const char* SettingsManager::kUserAgent = "user_agent";
const char* SettingsManager::kCachePath = "cache_path";
const char* SettingsManager::kUserDataPath = "user_data_path";
const char* SettingsManager::kAcceptLanguage = "accept_language";
const char* SettingsManager::kProxyServer = "proxy_server";
const char* SettingsManager::kWindowSizeX = "window_size_x";
const char* SettingsManager::kWindowSizeY = "window_size_y";

SettingsManager::SettingsManager()
{
    InitializeDefaults();
}

SettingsManager::~SettingsManager()
{
    // Save settings on destruction
    SaveSettings();
}

void SettingsManager::InitializeDefaults()
{
    SetString(kDefaultHomepage, "https://www.google.com");
    SetBool(kEnableJavascript, true);
    SetBool(kEnableImages, true);
    SetBool(kEnablePlugins, false);
    SetString(kUserAgent, "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) NativeBrowser/1.0.0 Safari/537.36");
    SetString(kCachePath, "./cache");
    SetString(kUserDataPath, "./userdata");
    SetString(kAcceptLanguage, "en-US,en;q=0.9");
    SetString(kProxyServer, "");
    SetInt(kWindowSizeX, 1024);
    SetInt(kWindowSizeY, 768);
}

bool SettingsManager::LoadSettings(const std::string& filepath)
{
    std::string path = filepath.empty() ? "settings.ini" : filepath;
    settings_file_path_ = path;

    std::ifstream file(path);
    if (!file.is_open()) {
        // File doesn't exist, use defaults
        return false;
    }

    std::string line;
    while (std::getline(file, line)) {
        // Skip comments and empty lines
        if (line.empty() || line[0] == '#' || line[0] == ';') {
            continue;
        }

        // Find the separator
        size_t separator_pos = line.find('=');
        if (separator_pos == std::string::npos) {
            continue; // Invalid line format
        }

        std::string key = line.substr(0, separator_pos);
        std::string value = line.substr(separator_pos + 1);

        // Trim whitespace
        key.erase(0, key.find_first_not_of(" \t\r\n"));
        key.erase(key.find_last_not_of(" \t\r\n") + 1);
        value.erase(0, value.find_first_not_of(" \t\r\n"));
        value.erase(value.find_last_not_of(" \t\r\n") + 1);

        settings_map_[key] = value;
    }

    file.close();
    return true;
}

bool SettingsManager::SaveSettings(const std::string& filepath)
{
    std::string path = filepath.empty() ? "settings.ini" : filepath;
    settings_file_path_ = path;

    std::ofstream file(path);
    if (!file.is_open()) {
        return false;
    }

    // Write header comment
    file << "# Native Browser Settings File\n";
    file << "# Generated on startup\n\n";

    // Write all settings
    for (const auto& pair : settings_map_) {
        file << pair.first << "=" << pair.second << "\n";
    }

    file.close();
    return true;
}

void SettingsManager::SetString(const std::string& key, const std::string& value)
{
    settings_map_[key] = value;
}

std::string SettingsManager::GetString(const std::string& key, const std::string& default_value) const
{
    auto it = settings_map_.find(key);
    return (it != settings_map_.end()) ? it->second : default_value;
}

void SettingsManager::SetInt(const std::string& key, int value)
{
    settings_map_[key] = std::to_string(value);
}

int SettingsManager::GetInt(const std::string& key, int default_value) const
{
    auto it = settings_map_.find(key);
    if (it != settings_map_.end()) {
        try {
            return std::stoi(it->second);
        } catch (const std::exception&) {
            return default_value;
        }
    }
    return default_value;
}

void SettingsManager::SetBool(const std::string& key, bool value)
{
    settings_map_[key] = value ? "true" : "false";
}

bool SettingsManager::GetBool(const std::string& key, bool default_value) const
{
    auto it = settings_map_.find(key);
    if (it != settings_map_.end()) {
        std::string value = it->second;
        // Convert to lowercase for comparison
        std::transform(value.begin(), value.end(), value.begin(), ::tolower);
        return (value == "true" || value == "1" || value == "yes" || value == "on");
    }
    return default_value;
}

void SettingsManager::SetDouble(const std::string& key, double value)
{
    settings_map_[key] = std::to_string(value);
}

double SettingsManager::GetDouble(const std::string& key, double default_value) const
{
    auto it = settings_map_.find(key);
    if (it != settings_map_.end()) {
        try {
            return std::stod(it->second);
        } catch (const std::exception&) {
            return default_value;
        }
    }
    return default_value;
}