// 페이지 쪽: X의 "링크 복사" 버튼(navigator.clipboard)을 가로채서 정리
(function () {
  const on = () => document.documentElement.dataset.xLinkClean !== "off";
  const clean = window.__xLinkClean;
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
