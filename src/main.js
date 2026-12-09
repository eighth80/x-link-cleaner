// 페이지 쪽: X의 "링크 복사" 버튼(navigator.clipboard)을 가로채서 정리
(function () {
  const on = () => document.documentElement.dataset.xLinkClean !== "off";
  const getEmbed = () => document.documentElement.dataset.xLinkEmbed || "";
  // x.com 링크: ? 뒤 추적 값 제거 + (선택) 임베드 도메인으로 변환
  const URL_RE = /https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^\s"'<>]*/gi;
  const clean = (text) => {
    if (typeof text !== "string" || !/(?:x|twitter)\.com\//i.test(text)) return text;
    const embed = getEmbed();
    return text.replace(URL_RE, (u) => {
      let out = u.split(/[?#]/)[0];
      if (embed && /\/status\/\d+/.test(out)) {
        out = out.replace(/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com/i, "https://" + embed);
      }
      return out;
    });
  };

  // "다른 방법으로 공유"(Web Share API) 정리
  if (navigator.share) {
    const origShare = navigator.share.bind(navigator);
    navigator.share = function (data) {
      if (on() && data && typeof data === "object") {
        data = Object.assign({}, data);
        if (typeof data.url === "string") data.url = clean(data.url);
        if (typeof data.text === "string") data.text = clean(data.text);
        if (typeof data.title === "string") data.title = clean(data.title);
      }
      return origShare(data);
    };
  }

  const cb = navigator.clipboard;
  if (!cb) return;

  const origWriteText = cb.writeText.bind(cb);
  cb.writeText = function (text) {
    return origWriteText(on() ? clean(text) : text);
  };

  if (cb.write && window.ClipboardItem) {
    const origWrite = cb.write.bind(cb);
    cb.write = async function (items) {
      if (!on()) return origWrite(items);
      const out = [];
      for (const item of items) {
        if (!item.types.includes("text/plain")) { out.push(item); continue; }
        const data = {};
        for (const t of item.types) {
          let blob = await item.getType(t);
          if (t === "text/plain") blob = new Blob([clean(await blob.text())], { type: t });
          data[t] = blob;
        }
        out.push(new ClipboardItem(data));
      }
      return origWrite(out);
    };
  }
})();
