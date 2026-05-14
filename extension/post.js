window.onload = async () => {
  const messageEl = document.getElementById('message');
  const spinnerEl = document.getElementById('spinner');

  try {
    const data = await chrome.storage.session.get('authPayload');

    if (!data.authPayload) {
      spinnerEl.style.display = 'none';
      messageEl.textContent = 'No credentials found. Please use the extension popup to extract cookies first.';
      messageEl.classList.add('error');
      return;
    }

    const { yssid, yssidSig, server } = data.authPayload;

    // Clear session storage immediately — credentials should not persist
    await chrome.storage.session.remove('authPayload');

    // Build a hidden form and POST to the analyzer login route
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = 'https://arknights-gacha.web.app/login';

    const fields = {
      method: 'cookie',
      server: server,
      yssid: yssid,
      yssidSig: yssidSig
    };

    for (const [name, value] of Object.entries(fields)) {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    }

    document.body.appendChild(form);
    form.submit();

  } catch (e) {
    spinnerEl.style.display = 'none';
    messageEl.textContent = 'Error: ' + e.message;
    messageEl.classList.add('error');
  }
};
