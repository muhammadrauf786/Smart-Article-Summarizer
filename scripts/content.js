chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractContent') {
    // Basic Readability approach: extract text from <article> or <p> tags
    let content = '';
    const article = document.querySelector('article');
    if (article) {
      content = article.innerText;
    } else {
      const paragraphs = document.querySelectorAll('p');
      paragraphs.forEach(p => {
        content += p.innerText + '\n';
      });
    }
    
    // Slice to first ~3000 words to prevent token limit exceeded
    const words = content.split(/\s+/);
    if (words.length > 3000) {
      content = words.slice(0, 3000).join(' ');
    }
    
    sendResponse({ text: content });
  }
  return true;
});
