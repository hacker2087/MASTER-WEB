#pragma once
#include <string>
#include <map>

// Manages browser settings and preferences
class SettingsManager
{
public:
    SettingsManager();
    ~SettingsManager();

    // Load settings from file
    bool LoadSettings(const std::string& filepath = "");

    // Save settings to file
    bool SaveSettings(const std::string& filepath = "");

    // Get/set string values
    void SetString(const std::string& key, const std::string& value);
    std::string GetString(const std::string& key, const std::string& default_value = "") const;

    // Get/set integer values
    void SetInt(const std::string& key, int value);
    int GetInt(const std::string& key, int default_value = 0) const;

    // Get/set boolean values
    void SetBool(const std::string& key, bool value);
    bool GetBool(const std::string& key, bool default_value = false) const;

    // Get/set double values
    void SetDouble(const std::string& key, double value);
    double GetDouble(const std::string& key, double default_value = 0.0) const;

    // Default settings
    static const char* kDefaultHomepage;
    static const char* kEnableJavascript;
    static const char* kEnableImages;
    static const char* kEnablePlugins;
    static const char* kUserAgent;
    static const char* kCachePath;
    static const char* kUserDataPath;
    static const char* kAcceptLanguage;
    static const char* kProxyServer;
    static const char* kWindowSizeX;
    static const char* kWindowSizeY;

private:
    std::map<std::string, std::string> settings_map_;
    std::string settings_file_path_;

    // Initialize default settings
    void InitializeDefaults();
};