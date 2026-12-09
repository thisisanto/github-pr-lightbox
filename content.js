(() => {
  const IMAGE_HOSTS = [
    "user-images.githubusercontent.com",
    "private-user-images.githubusercontent.com",
    "camo.githubusercontent.com",
  ];

  let overlay = null;
  let images = [];
  let index = 0;

  const isPrPage = () => /^\/[^/]+\/[^/]+\/pull\/\d+/.test(location.pathname);

  function isLightboxable(img) {
    if (img.classList.contains("emoji") || !img.closest(".markdown-body")) return false;
    const link = img.closest("a[href]");
    if (!link) return true;
    const href = link.href;
    if (href === img.src || href === img.currentSrc) return true;
    if (href === img.getAttribute("data-canonical-src")) return true;
    try {
      const url = new URL(href);
      if (IMAGE_HOSTS.includes(url.hostname)) return true;
      if (url.hostname === "github.com" && url.pathname.startsWith("/user-attachments/")) return true;
    } catch {}
    return false;
  }

  function show() {
    const item = images[index];
    const isVideo = item.tagName === "VIDEO";
    const media = document.createElement(isVideo ? "video" : "img");
    media.className = "gplb-img";
    media.src = item.currentSrc || item.src || item.querySelector("source")?.src || "";
    if (isVideo) {
      media.controls = true;
      media.autoplay = true;
      if (!item.paused) item.pause();
    } else {
      media.alt = item.alt || "";
    }
    overlay.querySelector(".gplb-img").replaceWith(media);
    overlay.querySelector(".gplb-counter").textContent = `${index + 1} / ${images.length}`;
    const multi = images.length > 1;
    overlay.querySelector(".gplb-prev").style.display = multi ? "" : "none";
    overlay.querySelector(".gplb-next").style.display = multi ? "" : "none";
  }

  function step(delta) {
    index = (index + delta + images.length) % images.length;
    show();
  }

  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.documentElement.classList.remove("gplb-open");
    window.removeEventListener("keydown", onKey, true);
  }

  function onKey(e) {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "Escape") close();
    else return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }

  function button(cls, label, title, onClick) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `gplb-btn ${cls}`;
    b.textContent = label;
    b.title = title;
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    return b;
  }

  function open(clicked) {
    images = [...document.querySelectorAll(".markdown-body img, .markdown-body video")].filter(
      (el) => el.tagName === "VIDEO" || isLightboxable(el),
    );
    index = Math.max(0, images.indexOf(clicked));

    overlay = document.createElement("div");
    overlay.className = "gplb-overlay";
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });

    const img = document.createElement("img");
    img.className = "gplb-img";
    const counter = document.createElement("div");
    counter.className = "gplb-counter";

    overlay.append(
      img,
      counter,
      button("gplb-prev", "‹", "Previous (←)", () => step(-1)),
      button("gplb-next", "›", "Next (→)", () => step(1)),
      button("gplb-close", "×", "Close (Esc)", close),
    );
    document.body.append(overlay);
    document.documentElement.classList.add("gplb-open");
    window.addEventListener("keydown", onKey, true);
    show();
  }

  document.addEventListener(
    "click",
    (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!isPrPage()) return;
      const img = e.target.closest?.("img");
      if (!img || !isLightboxable(img)) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      open(img);
    },
    true,
  );

  // GitHub navigates client-side; drop the lightbox if the page changes under it.
  document.addEventListener("turbo:visit", close);
  window.addEventListener("popstate", close);
})();
