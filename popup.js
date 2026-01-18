document.getElementById("toggle").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    console.log("Sending toggle-dark-mode message to content script");
    chrome.tabs.sendMessage(tabs[0].id, { action: "toggle-dark-mode" });
  });
});
