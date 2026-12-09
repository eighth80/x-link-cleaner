// 확장 쪽: 설정 동기화 + 드래그해서 Ctrl+C 했을 때도 정리
(() => {
  const URL_RE = /https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^\s?#"'<>]*[?#][^\s"'<>]*/gi;
  const clean = (text) =>
    typeof text === "string" && /[?#]/.test(text)
      ? text.replace(URL_RE, (u) => u.split(/[?#]/)[0])
      : text;
let enabled = true;
const apply = () => { document.documentElement.dataset.xLinkClean = enabled ? "on" : "off"; };
apply();
chrome.storage.sync.get({ enabled: true }, (s) => { enabled = s.enabled; apply(); });
chrome.storage.onChanged.addListener((c) => { if (c.enabled) { enabled = c.enabled.newValue; apply(); } });

document.addEventListener("copy", (e) => {
  if (!enabled) return;
  const el = document.activeElement;
  let text;
  if (el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT") && typeof el.selectionStart === "number") {
    text = el.value.substring(el.selectionStart, el.selectionEnd); // 숨은 textarea로 복사하는 방식 대응
  } else {
    text = String(window.getSelection() || "");
  }
  if (!text) return;
  const out = clean(text);
  if (out === text) return;
  e.clipboardData.setData("text/plain", out);
  e.preventDefault();
}, true);
})();
