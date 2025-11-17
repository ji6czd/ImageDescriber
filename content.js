// コンテンツスクリプト: フォーカスされた画像のURLを取得
let focusedImageUrl = null;

// 画像にフォーカスがあたったときにURLを記録
document.addEventListener('focusin', (e) => {
    if (e.target.tagName === 'IMG') {
        focusedImageUrl = e.target.src;
    }
}, true);

// フォーカスが外れたらクリア
document.addEventListener('focusout', (e) => {
    if (e.target.tagName === 'IMG') {
        focusedImageUrl = null;
    }
}, true);

// background.jsからのメッセージを受信
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getFocusedImage') {
        const activeElement = document.activeElement;
        const focusInfo = {
            tagName: activeElement.tagName,
            id: activeElement.id || '(なし)',
            className: activeElement.className || '(なし)',
            type: activeElement.type || '(なし)'
        };
        sendResponse({
            imageUrl: focusedImageUrl,
            focusedElement: focusInfo
        });
    }
});