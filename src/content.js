// 확장 쪽: 설정 동기화 + 드래그해서 Ctrl+C 했을 때도 정리
(() => {
  let enabled = true;
  let embed = ""; // "" = x.com 그대로, 또는 "fxtwitter.com" / "fixupx.com"

  // x.com 링크: ? 뒤 추적 값 제거 + (선택) 임베드 도메인으로 변환
  const URL_RE = /https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^\s"'<>]*/gi;
  const clean = (text) => {
    if (typeof text !== "string" || !/(?:x|twitter)\.com\//i.test(text)) return text;
    return text.replace(URL_RE, (u) => {
      let out = u.split(/[?#]/)[0];
      if (embed && /\/status\/\d+/.test(out)) {
        out = out.replace(/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com/i, "https://" + embed);
      }
      return out;
    });
  };

  // 페이지 쪽(main.js)에 설정 전달
  const apply = () => {
    document.documentElement.dataset.xLinkClean = enabled ? "on" : "off";
    document.documentElement.dataset.xLinkEmbed = embed;
  };
  apply();
  chrome.storage.sync.get({ enabled: true, embed: "" }, (s) => {
    enabled = s.enabled;
    embed = s.embed;
    apply();
  });
  chrome.storage.onChanged.addListener((c) => {
    if (c.enabled) enabled = c.enabled.newValue;
    if (c.embed) embed = c.embed.newValue;
    apply();
  });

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
