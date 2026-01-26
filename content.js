let styleElement = null;
let currentTheme = 'off';

const themes = {
  dark: {
    bg: '#121212',
    text: '#e6e6e6',
    link: '#7fb3ff',
    linkHover: '#a3c9ff',
    border: '#2b2b2b',
    imgFilter: 'brightness(0.9) contrast(1.05)'
  },
  green: {
    bg: '#0f2a1c',
    text: '#c7e9d6',
    link: '#8fd9ff',
    linkHover: '#b6e6ff',
    border: '#1c4d38',
    imgFilter: 'brightness(0.88) contrast(1.08) hue-rotate(110deg)'
  },
  red: {
    bg: '#2a0f12',
    text: '#f3c8c8',
    link: '#9cc3ff',
    linkHover: '#c2dcff',
    border: '#4a1f22',
    imgFilter: 'brightness(0.85) contrast(1.1) hue-rotate(-8deg)'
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

    body, body *:not(img):not(video):not(canvas):not(svg) {
      background-color: ${themeConfig.bg} !important;
      color: ${themeConfig.text} !important;
      border-color: ${themeConfig.border} !important;
    }

    a, a * , a:visited, a:visited * {
      color: ${themeConfig.link} !important;
    }

    a:hover, a:focus, a:active,
    a:hover *, a:focus *, a:active * {
      color: ${themeConfig.linkHover} !important;
      text-decoration: underline !important;
      text-decoration-color: ${themeConfig.linkHover} !important;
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

// Load saved settings on content script load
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
