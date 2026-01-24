// Load saved theme on popup open
window.addEventListener('load', () => {
  chrome.storage.local.get('selectedTheme', (result) => {
    const theme = result.selectedTheme || 'off';
    document.getElementById('theme-select').value = theme;
  });
});

// Apply theme immediately when selection changes
document.getElementById('theme-select').addEventListener('change', () => {
  const theme = document.getElementById('theme-select').value;
  chrome.storage.local.set({ selectedTheme: theme });
  
  // Apply theme to all tabs
  chrome.tabs.query({}, (tabs) => {
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, { action: "apply-theme", theme: theme }).catch((error) => {
        console.log("Could not apply theme to tab:", error);
      });
    });
  });
});
