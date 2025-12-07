/******/ (() => { // webpackBootstrap
/*!********************************!*\
  !*** ./src/content/content.ts ***!
  \********************************/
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

/******/ })()
;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29udGVudC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQTtBQUNBO0FBQ0EsQ0FBQztBQUNEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUztBQUNUO0FBQ0E7QUFDQSxDQUFDO0FBQ0QiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9haS1hc3Npc3RhbnQtaGVpa2UtaWxpYWQvLi9zcmMvY29udGVudC9jb250ZW50LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8vIENvbnRlbnQgc2NyaXB0IC0gcnVucyBvbiBhbGwgd2ViIHBhZ2VzXG5sZXQgbGFzdEhpZ2hsaWdodGVkVGV4dCA9ICcnO1xuLy8gTGlzdGVuIGZvciB0ZXh0IHNlbGVjdGlvblxuZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcignbW91c2V1cCcsICgpID0+IHtcbiAgICBjb25zdCBzZWxlY3RlZFRleHQgPSB3aW5kb3cuZ2V0U2VsZWN0aW9uKCk/LnRvU3RyaW5nKCkudHJpbSgpO1xuICAgIGlmIChzZWxlY3RlZFRleHQgJiYgc2VsZWN0ZWRUZXh0Lmxlbmd0aCA+IDApIHtcbiAgICAgICAgbGFzdEhpZ2hsaWdodGVkVGV4dCA9IHNlbGVjdGVkVGV4dDtcbiAgICAgICAgLy8gU3RvcmUgdGhlIGhpZ2hsaWdodGVkIHRleHRcbiAgICAgICAgY2hyb21lLnN0b3JhZ2UubG9jYWwuc2V0KHtcbiAgICAgICAgICAgIGhpZ2hsaWdodGVkVGV4dDogc2VsZWN0ZWRUZXh0LFxuICAgICAgICAgICAgdGltZXN0YW1wOiBuZXcgRGF0ZSgpLnRvSVNPU3RyaW5nKCksXG4gICAgICAgICAgICBwYWdlVXJsOiB3aW5kb3cubG9jYXRpb24uaHJlZixcbiAgICAgICAgICAgIHBhZ2VUaXRsZTogZG9jdW1lbnQudGl0bGVcbiAgICAgICAgfSk7XG4gICAgICAgIC8vIE9wdGlvbmFsOiBTaG93IGEgdmlzdWFsIGluZGljYXRvclxuICAgICAgICBjb25zb2xlLmxvZygnVGV4dCBoaWdobGlnaHRlZDonLCBzZWxlY3RlZFRleHQuc3Vic3RyaW5nKDAsIDUwKSArICcuLi4nKTtcbiAgICB9XG59KTtcbi8vIExpc3RlbiBmb3IgbWVzc2FnZXMgZnJvbSBwb3B1cFxuY2hyb21lLnJ1bnRpbWUub25NZXNzYWdlLmFkZExpc3RlbmVyKChyZXF1ZXN0LCBzZW5kZXIsIHNlbmRSZXNwb25zZSkgPT4ge1xuICAgIGlmIChyZXF1ZXN0LmFjdGlvbiA9PT0gJ2dldEhpZ2hsaWdodGVkVGV4dCcpIHtcbiAgICAgICAgc2VuZFJlc3BvbnNlKHtcbiAgICAgICAgICAgIHRleHQ6IGxhc3RIaWdobGlnaHRlZFRleHQsXG4gICAgICAgICAgICB1cmw6IHdpbmRvdy5sb2NhdGlvbi5ocmVmLFxuICAgICAgICAgICAgdGl0bGU6IGRvY3VtZW50LnRpdGxlXG4gICAgICAgIH0pO1xuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbn0pO1xuY29uc29sZS5sb2coJ1NhbXVyYWkgJiBHcmVlayBDbGFzc2ljcyBSZWFkZXI6IENvbnRlbnQgc2NyaXB0IGxvYWRlZCcpO1xuIl0sIm5hbWVzIjpbXSwiaWdub3JlTGlzdCI6W10sInNvdXJjZVJvb3QiOiIifQ==