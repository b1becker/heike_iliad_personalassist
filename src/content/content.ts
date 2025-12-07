// Content script - runs on all web pages
let lastHighlightedText = '';

// Listen for text selection
document.addEventListener('mouseup', () => {
  const selectedText = window.getSelection()?.toString().trim();
  
  if (selectedText && selectedText.length > 0) {
    lastHighlightedText = selectedText;
    
    // Store the highlighted text
    chrome.storage.local.set({ 
      highlightedText: selectedText,
      timestamp: new Date().toISOString(),
      pageUrl: window.location.href,
      pageTitle: document.title
    });
    
    // Optional: Show a visual indicator
    console.log('Text highlighted:', selectedText.substring(0, 50) + '...');
  }
});

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getHighlightedText') {
    sendResponse({ 
      text: lastHighlightedText,
      url: window.location.href,
      title: document.title
    });
  }
  return true;
});

console.log('Samurai & Greek Classics Reader: Content script loaded');
