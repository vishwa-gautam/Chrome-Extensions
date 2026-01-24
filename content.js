let styleElement = null;
let currentTheme = 'off';

const themes = {
  dark: {
    bg: '#1a1a1a',
    text: '#e0e0e0',
    link: '#64b5f6',
    border: '#404040',
    imgFilter: 'brightness(0.9) contrast(1.1)'
  },
  green: {
    bg: '#0d2b1a',
    text: '#b8e6d5',
    link: '#90ee90',
    border: '#1a5c3a',
    imgFilter: 'brightness(0.85) contrast(1.15) hue-rotate(120deg)'
  },
  red: {
    bg: '#2b0a0a',
    text: '#f0d0d0',
    link: '#ff9999',
    border: '#5c1a1a',
    imgFilter: 'brightness(0.8) contrast(1.2) hue-rotate(-10deg)'
  }
};

function applyTheme(theme) {
  if (theme === 'off') {
    removeTheme();
    return;
  }

  removeTheme();
  
  const themeConfig = themes[theme];
  styleElement = document.createElement('style');
  styleElement.id = 'universal-theme-mode';

  styleElement.innerHTML = `
    html, body {
      background-color: ${themeConfig.bg} !important;
      color: ${themeConfig.text} !important;
    }

    * {
      background-color: transparent !important;
      color: ${themeConfig.text} !important;
      border-color: ${themeConfig.border} !important;
    }

    a {
      color: ${themeConfig.link} !important;
    }

    button, input[type="button"], input[type="submit"] {
      background-color: ${themeConfig.border} !important;
      color: ${themeConfig.text} !important;
    }

    input, textarea, select {
      background-color: ${themeConfig.bg} !important;
      color: ${themeConfig.text} !important;
      border-color: ${themeConfig.border} !important;
    }

    img, video {
      filter: ${themeConfig.imgFilter};
    }

    code, pre {
      background-color: ${themeConfig.border} !important;
      color: ${themeConfig.text} !important;
    }
  `;

  document.head.appendChild(styleElement);
  currentTheme = theme;
}

function removeTheme() {
  if (styleElement) {
    styleElement.remove();
    styleElement = null;
  }
  currentTheme = 'off';
}

// Load saved theme on content script load
chrome.storage.local.get('selectedTheme', (result) => {
  const theme = result.selectedTheme || 'off';
  if (theme !== 'off') {
    applyTheme(theme);
  }
});

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'apply-theme') {
    applyTheme(message.theme);
  }
});
