// Background service worker
chrome.runtime.onInstalled.addListener(() => {
  console.log('Samurai & Greek Classics Reader installed');
  
  // Create context menu for highlighted text
  chrome.contextMenus.create({
    id: 'explainText',
    title: 'Explain with Classics Reader',
    contexts: ['selection']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'explainText' && info.selectionText) {
    // Store the selected text
    chrome.storage.local.set({
      highlightedText: info.selectionText,
      timestamp: new Date().toISOString(),
      pageUrl: tab?.url || '',
      pageTitle: tab?.title || ''
    });
    
    // Open the popup (user can click the extension icon)
    console.log('Text stored:', info.selectionText.substring(0, 50) + '...');
  }
});

console.log('Background service worker loaded');
