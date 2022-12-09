chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'summarize') {
    chrome.storage.local.get(['openaiApiKey'], async (result) => {
      const apiKey = result.openaiApiKey;
      if (!apiKey) {
        sendResponse({ error: 'No API Key found. Please save it first.' });
        return;
      }

      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{
              role: "system",
              content: "You are an expert summarizer. Provide a concise 3-bullet-point summary of the following article."
            }, {
              role: "user",
              content: request.text
            }],
            temperature: 0.5
          })
        });

        const data = await response.json();
        if (data.error) {
          sendResponse({ error: data.error.message });
        } else {
          sendResponse({ summary: data.choices[0].message.content });
        }
      } catch (err) {
        sendResponse({ error: err.message });
      }
    });

    return true; // Keep channel open for async
  }
});
