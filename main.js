chrome.action.onClicked.addListener((tab) => {
    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["fullscreen.js"],
    });
});

// Detect dark mode and change icon accordingly
chrome.runtime.onInstalled.addListener(() => {
    updateIcon();
});

chrome.runtime.onStartup.addListener(() => {
    updateIcon();
});

function updateIcon() {
    // Detect if system prefers dark mode
    const isDarkMode =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches;

    chrome.action.setIcon({
        path: isDarkMode
            ? {
                  16: "icon-white.png",
                  48: "icon-white.png",
                  128: "icon-white.png",
              }
            : {
                  16: "icon-black.png",
                  48: "icon-black.png",
                  128: "icon-black.png",
              },
    });
}
