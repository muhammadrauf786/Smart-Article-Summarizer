document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const saveBtn = document.getElementById('saveBtn');
  const summarizeBtn = document.getElementById('summarizeBtn');
  const summaryDiv = document.getElementById('summary');
  const loader = document.getElementById('loader');

  chrome.storage.local.get(['openaiApiKey'], (result) => {
    if (result.openaiApiKey) {
      apiKeyInput.value = result.openaiApiKey;
    }
  });

  saveBtn.addEventListener('click', () => {
    const key = apiKeyInput.value.trim();
    if (key) {
      chrome.storage.local.set({ openaiApiKey: key }, () => {
        alert('Key saved!');
      });
    }
  });

  summarizeBtn.addEventListener('click', async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    loader.style.display = 'block';
    summaryDiv.innerHTML = '';
    summarizeBtn.disabled = true;

    // Inject content script if not already there, then send message
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['scripts/content.js']
    }, () => {
      chrome.tabs.sendMessage(tab.id, { action: 'extractContent' }, (response) => {
        if (!response || !response.text) {
          loader.style.display = 'none';
          summarizeBtn.disabled = false;
          summaryDiv.innerHTML = '<span style="color:red">Failed to read page content.</span>';
          return;
        }

        // Send to background to get summary
        chrome.runtime.sendMessage({ action: 'summarize', text: response.text }, (bgResponse) => {
          loader.style.display = 'none';
          summarizeBtn.disabled = false;
          if (bgResponse && bgResponse.summary) {
            summaryDiv.innerHTML = bgResponse.summary.replace(/\n/g, '<br>');
          } else if (bgResponse && bgResponse.error) {
            summaryDiv.innerHTML = `<span style="color:red">Error: ${bgResponse.error}</span>`;
          } else {
            summaryDiv.innerHTML = '<span style="color:red">An unknown error occurred.</span>';
          }
        });
      });
    });
  });
});
