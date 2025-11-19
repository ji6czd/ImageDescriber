// 保存処理
function saveApiKey() {
    const apiKey = document.getElementById('apiKey').value;
    const model = document.getElementById('model').value;

    // (補足) もし音声読み上げが不要、または
    // このコンテキストで動作しない場合は、
    // 以下の3行をコメントアウトまたは削除しても構いません。
    try {
        const utterance = new SpeechSynthesisUtterance('保存しました');
        utterance.lang = 'ja-JP';
        speechSynthesis.speak(utterance);
    } catch (e) {
        console.warn("Speech synthesis failed in options UI:", e.message);
    }

    chrome.storage.local.set({ geminiApiKey: apiKey, geminiModel: model }, () => {
        const status = document.getElementById('status');
        status.textContent = '保存しました！';

        setTimeout(() => {
            status.textContent = '';
            // "open_in_tab": false の場合、window.close() で
            // オプションUIを閉じることができます。
            window.close();
        }, 2000);
    });
}

// DOM読み込み完了後にイベントリスナーを登録
document.addEventListener('DOMContentLoaded', () => {
    const saveButton = document.getElementById('save');

    saveButton.addEventListener('click', saveApiKey);

    // 読み込み処理
    chrome.storage.local.get(['geminiApiKey', 'geminiModel'], (result) => {
        if (result.geminiApiKey) {
            document.getElementById('apiKey').value = result.geminiApiKey;
        }
        if (result.geminiModel) {
            document.getElementById('model').value = result.geminiModel;
        } else {
            // デフォルトはgemini-2.5-flash
            document.getElementById('model').value = 'gemini-2.5-flash';
        }
    });
});