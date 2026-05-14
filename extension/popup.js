document.addEventListener('DOMContentLoaded', () => {
  const serverSelect = document.getElementById('serverSelect');
  const openSiteBtn = document.getElementById('openSiteBtn');
  const extractBtn = document.getElementById('extractBtn');
  const statusDiv = document.getElementById('status');

  const SERVER_MAP = {
    jp: {
      url: 'https://account.yostar.co.jp',
      cookieUrl: 'https://account.yostar.co.jp'
    },
    en: {
      url: 'https://account.yo-star.com',
      cookieUrl: 'https://account.yo-star.com'
    },
    kr: {
      url: 'https://account.yostar.kr',
      cookieUrl: 'https://account.yostar.kr'
    }
  };

  function setStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = '';
    if (type) statusDiv.classList.add('status-' + type);
  }

  // Step 2: Open official site
  openSiteBtn.addEventListener('click', () => {
    const server = serverSelect.value;
    const config = SERVER_MAP[server];
    chrome.tabs.create({ url: config.url });
    setStatus('Please log in, then come back and click Step 3.', 'info');
  });

  // Step 3: Extract cookies & analyze
  extractBtn.addEventListener('click', async () => {
    const server = serverSelect.value;
    const config = SERVER_MAP[server];

    setStatus('Extracting cookies...', 'info');
    extractBtn.disabled = true;

    try {
      // Read YSSID cookie
      const yssidCookie = await chrome.cookies.get({
        url: config.cookieUrl,
        name: 'YSSID'
      });

      if (!yssidCookie || !yssidCookie.value) {
        setStatus('Error: YSSID cookie not found. Please log in first.', 'error');
        extractBtn.disabled = false;
        return;
      }

      // Read YSSID.sig cookie
      const yssidSigCookie = await chrome.cookies.get({
        url: config.cookieUrl,
        name: 'YSSID.sig'
      });

      if (!yssidSigCookie || !yssidSigCookie.value) {
        setStatus('Error: YSSID.sig cookie not found. Please log in first.', 'error');
        extractBtn.disabled = false;
        return;
      }

      // Store in session storage for post.html to consume
      await chrome.storage.session.set({
        authPayload: {
          yssid: yssidCookie.value,
          yssidSig: yssidSigCookie.value,
          server: server
        }
      });

      setStatus('Cookies extracted! Redirecting to analyzer...', 'success');

      // Open post.html which will auto-submit the form
      chrome.tabs.create({ url: chrome.runtime.getURL('post.html') });

    } catch (e) {
      setStatus('Error: ' + e.message, 'error');
      extractBtn.disabled = false;
    }
  });
});
