let isDark = false;
let styleElement = null;

function enableDarkMode() {
  styleElement = document.createElement("style");
  styleElement.id = "universal-dark-mode";

  styleElement.innerHTML = `
    html, body {
      background-color: #000 !important;
      color: #d3d3d3 !important;
    }

    * {
      background-color: transparent !important;
      color: #d3d3d3 !important;
      border-color: #555 !important;
    }

    a {
      color: #8ab4f8 !important;
    }

    img, video {
      filter: brightness(0.8) contrast(1.2);
    }
  `;

  document.head.appendChild(styleElement);
  isDark = true;
}

function disableDarkMode() {
  if (styleElement) {
    styleElement.remove();
    styleElement = null;
  }
  isDark = false;
}

chrome.runtime.onMessage.addListener((message) => {
  console.log("Received message:", message);
  if (message.action === "toggle-dark-mode") {
    isDark ? disableDarkMode() : enableDarkMode();
  }
});
