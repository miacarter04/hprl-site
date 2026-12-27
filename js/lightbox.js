/* Photo gallery (lightbox) for the Events cards on the homepage.

   How to use: give any button a data-gallery attribute listing its photos,
   separated by "|", and a data-title for the caption, e.g.
     <button class="event-media" data-gallery="a.jpg|b.jpg|c.jpg" data-title="Expo">...</button>
   Clicking it opens the photos large, with previous/next arrows.
   Keyboard: left/right arrows to flip, Esc to close. On phones you can swipe. */
(function () {
  var box, img, caption, counter, prevBtn, nextBtn, closeBtn;
  var photos = [], index = 0, title = "", opener = null;

  function build() {
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Photo gallery");
    box.hidden = true;
    box.innerHTML =
      '<button class="lb-close" type="button" aria-label="Close gallery">&times;</button>' +
      '<button class="lb-prev" type="button" aria-label="Previous photo">&#8249;</button>' +
      '<figure class="lb-figure"><img alt=""><figcaption><span class="lb-title"></span>' +
      '<span class="lb-count"></span></figcaption></figure>' +
      '<button class="lb-next" type="button" aria-label="Next photo">&#8250;</button>';
    document.body.appendChild(box);
    img = box.querySelector("img");
    caption = box.querySelector(".lb-title");
    counter = box.querySelector(".lb-count");
    prevBtn = box.querySelector(".lb-prev");
    nextBtn = box.querySelector(".lb-next");
    closeBtn = box.querySelector(".lb-close");

    prevBtn.addEventListener("click", function () { show(index - 1); });
    nextBtn.addEventListener("click", function () { show(index + 1); });
    closeBtn.addEventListener("click", close);
    // Clicking the dark background (not the photo or buttons) closes it
    box.addEventListener("click", function (e) { if (e.target === box) close(); });

    // Swipe left/right on touch screens
    var startX = null;
    box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
      startX = null;
    });
  }

  function show(i) {
    index = (i + photos.length) % photos.length;   // wraps around at the ends
    img.src = photos[index];
    img.alt = title + ", photo " + (index + 1) + " of " + photos.length;
    caption.textContent = title;
    counter.textContent = photos.length > 1 ? (index + 1) + " / " + photos.length : "";
    // Load the next photo in the background so flipping feels instant
    if (photos.length > 1) { new Image().src = photos[(index + 1) % photos.length]; }
  }

  function open(btn) {
    if (!box) build();
    opener = btn;
    photos = btn.getAttribute("data-gallery").split("|");
    title = btn.getAttribute("data-title") || "";
    var single = photos.length < 2;
    prevBtn.hidden = single;
    nextBtn.hidden = single;
    show(0);
    box.hidden = false;
    document.documentElement.classList.add("lb-open");
    closeBtn.focus();
  }

  function close() {
    box.hidden = true;
    document.documentElement.classList.remove("lb-open");
    if (opener) opener.focus();
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-gallery]");
    if (btn) { e.preventDefault(); open(btn); }
  });

  document.addEventListener("keydown", function (e) {
    if (!box || box.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft" && photos.length > 1) show(index - 1);
    else if (e.key === "ArrowRight" && photos.length > 1) show(index + 1);
    else if (e.key === "Tab") {
      // keep keyboard focus inside the gallery while it is open
      var f = [].filter.call(box.querySelectorAll("button"), function (b) { return !b.hidden; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
