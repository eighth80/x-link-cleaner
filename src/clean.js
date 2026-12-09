// x.com / twitter.com 링크에서 ? 뒤 추적 값 제거
(function (g) {
  const URL_RE = /https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^\s?#"'<>]*[?#][^\s"'<>]*/gi;
  g.__xLinkClean = function (text) {
    if (typeof text !== "string" || (text.indexOf("?") === -1 && text.indexOf("#") === -1)) return text;
    return text.replace(URL_RE, (u) => u.split(/[?#]/)[0]);
  };
})(window);
