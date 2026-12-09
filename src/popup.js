const box = document.getElementById("enabled");
const ex = document.getElementById("ex");
const radios = document.querySelectorAll("input[name=embed]");

const showExample = (embed) => {
  ex.innerHTML = "x.com/…/status/123<s>?s=20&amp;t=abc</s><br>→ " + (embed || "x.com") + "/…/status/123";
};

chrome.storage.sync.get({ enabled: true, embed: "" }, (s) => {
  box.checked = s.enabled;
  const r = document.querySelector(`input[name=embed][value="${s.embed}"]`);
  if (r) r.checked = true;
  showExample(s.embed);
});

box.addEventListener("change", () => chrome.storage.sync.set({ enabled: box.checked }));
radios.forEach((r) =>
  r.addEventListener("change", () => {
    chrome.storage.sync.set({ embed: r.value });
    showExample(r.value);
  })
);
