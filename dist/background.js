/******/ (() => { // webpackBootstrap
/*!**************************************!*\
  !*** ./src/background/background.ts ***!
  \**************************************/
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

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiYmFja2dyb3VuZC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTCxDQUFDO0FBQ0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQTtBQUNBLENBQUM7QUFDRCIsInNvdXJjZXMiOlsid2VicGFjazovL2FpLWFzc2lzdGFudC1oZWlrZS1pbGlhZC8uL3NyYy9iYWNrZ3JvdW5kL2JhY2tncm91bmQudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLy8gQmFja2dyb3VuZCBzZXJ2aWNlIHdvcmtlclxuY2hyb21lLnJ1bnRpbWUub25JbnN0YWxsZWQuYWRkTGlzdGVuZXIoKCkgPT4ge1xuICAgIGNvbnNvbGUubG9nKCdTYW11cmFpICYgR3JlZWsgQ2xhc3NpY3MgUmVhZGVyIGluc3RhbGxlZCcpO1xuICAgIC8vIENyZWF0ZSBjb250ZXh0IG1lbnUgZm9yIGhpZ2hsaWdodGVkIHRleHRcbiAgICBjaHJvbWUuY29udGV4dE1lbnVzLmNyZWF0ZSh7XG4gICAgICAgIGlkOiAnZXhwbGFpblRleHQnLFxuICAgICAgICB0aXRsZTogJ0V4cGxhaW4gd2l0aCBDbGFzc2ljcyBSZWFkZXInLFxuICAgICAgICBjb250ZXh0czogWydzZWxlY3Rpb24nXVxuICAgIH0pO1xufSk7XG4vLyBIYW5kbGUgY29udGV4dCBtZW51IGNsaWNrc1xuY2hyb21lLmNvbnRleHRNZW51cy5vbkNsaWNrZWQuYWRkTGlzdGVuZXIoKGluZm8sIHRhYikgPT4ge1xuICAgIGlmIChpbmZvLm1lbnVJdGVtSWQgPT09ICdleHBsYWluVGV4dCcgJiYgaW5mby5zZWxlY3Rpb25UZXh0KSB7XG4gICAgICAgIC8vIFN0b3JlIHRoZSBzZWxlY3RlZCB0ZXh0XG4gICAgICAgIGNocm9tZS5zdG9yYWdlLmxvY2FsLnNldCh7XG4gICAgICAgICAgICBoaWdobGlnaHRlZFRleHQ6IGluZm8uc2VsZWN0aW9uVGV4dCxcbiAgICAgICAgICAgIHRpbWVzdGFtcDogbmV3IERhdGUoKS50b0lTT1N0cmluZygpLFxuICAgICAgICAgICAgcGFnZVVybDogdGFiPy51cmwgfHwgJycsXG4gICAgICAgICAgICBwYWdlVGl0bGU6IHRhYj8udGl0bGUgfHwgJydcbiAgICAgICAgfSk7XG4gICAgICAgIC8vIE9wZW4gdGhlIHBvcHVwICh1c2VyIGNhbiBjbGljayB0aGUgZXh0ZW5zaW9uIGljb24pXG4gICAgICAgIGNvbnNvbGUubG9nKCdUZXh0IHN0b3JlZDonLCBpbmZvLnNlbGVjdGlvblRleHQuc3Vic3RyaW5nKDAsIDUwKSArICcuLi4nKTtcbiAgICB9XG59KTtcbmNvbnNvbGUubG9nKCdCYWNrZ3JvdW5kIHNlcnZpY2Ugd29ya2VyIGxvYWRlZCcpO1xuIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==