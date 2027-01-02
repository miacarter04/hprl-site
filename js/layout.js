/* =========================================================
   Shared header and footer.
   Edit the menu or footer HERE and it changes on every page.
   ========================================================= */
(function () {
  // Shown at the bottom of every page. Change this whenever you publish updates.
  var LAST_UPDATED = "January 2027";

  // The menu: [label, file]. Add, remove or reorder pages here.
  var PAGES = [
    ["Home", "index.html"],
    ["About", "about.html"],
    ["Research", "research.html"],
    ["People", "people.html"],
    ["Publications", "publications.html"],
    ["Outreach", "outreach.html"],
    ["Contact", "calendar.html"]
  ];

  var current = location.pathname.split("/").pop() || "index.html";

  var links = PAGES.map(function (p) {
    var here = p[1] === current ? ' aria-current="page"' : "";
    return '<li><a href="' + p[1] + '"' + here + ">" + p[0] + "</a></li>";
  }).join("");

  var header =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html">' +
        '<img src="images/hprl-logo-2027.png" alt="" width="58" height="59">' +
        "<span>Human Performance &amp; Robotics Lab" +
        "<small>California State University, Long Beach</small></span></a>" +
      '<button class="menu-btn" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
      '<nav class="nav" id="site-nav" aria-label="Main"><ul>' + links + "</ul></nav>" +
    "</div></header>";

  var footer =
    '<footer class="site-footer"><div class="wrap">' +
      '<div class="cols">' +
        "<div><h3>Human Performance &amp; Robotics Lab</h3>" +
          "<p>Director: Dr. Emel Demircan<br>Mechanical &amp; Aerospace Engineering<br>California State University, Long Beach<br>1250 Bellflower Blvd., Long Beach, CA 90840</p></div>" +
        "<div><h3>Contact</h3>" +
          '<p>Email: <a href="mailto:Emel.Demircan@csulb.edu">Emel.Demircan@csulb.edu</a><br>Phone: (562) 985-1520</p></div>' +
        "<div><h3>Pages</h3><p>" +
          PAGES.map(function (p) { return '<a href="' + p[1] + '">' + p[0] + "</a>"; }).join(" · ") +
        "</p></div>" +
      "</div>" +
      '<p class="fine">© ' + new Date().getFullYear() + " Human Performance and Robotics Laboratory, CSULB · <span class=\"nowrap\">Last updated " + LAST_UPDATED + "</span></p>" +
    "</div></footer>";

  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;

  // Mobile menu toggle
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("site-nav");
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
})();

/* Outreach section (Outreach + Research pages): size the two stacked photos from the height of the
   "Outreach" paragraph at its normal reading width (both photos keep their full shape), then let the
   paragraph run to the right edge so it ends where the VR photo below it ends. Phones stack instead. */
(function () {
  function fit() {
    document.querySelectorAll(".outreach-block .o-row.o-flip").forEach(function (row) {
      var text = row.querySelector(".o-text"), stack = row.querySelector(".o-stack");
      if (!text || !stack) return;
      var para = text.querySelector("p");
      if (para) para.style.maxWidth = "";                /* measure at the normal reading width */
      if (window.innerWidth <= 820) { row.style.gridTemplateColumns = ""; return; }
      var imgs = stack.querySelectorAll("img"), inv = 0;
      for (var i = 0; i < imgs.length; i++) {
        if (!imgs[i].naturalWidth) return;               /* wait until loaded */
        inv += imgs[i].naturalHeight / imgs[i].naturalWidth;
      }
      var gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
      var top = parseFloat(getComputedStyle(stack).marginTop) || 0;
      var h = text.getBoundingClientRect().height - top - gap * (imgs.length - 1);
      var w = Math.max(260, Math.min(h / inv, row.clientWidth * 0.5));
      row.style.gridTemplateColumns = w + "px minmax(0,1fr)";
      if (para) para.style.maxWidth = "none";            /* then run the text to the right edge */
    });
  }
  window.addEventListener("load", fit);
  window.addEventListener("resize", fit);
  document.querySelectorAll(".outreach-block .o-stack img").forEach(function (im) {
    im.loading = "eager"; im.addEventListener("load", fit);
  });
})();

/* Printing / Save as PDF: load every photo first, since photos lower on the page normally load only
   when scrolled to. Also start loading them quietly a few seconds after the page opens. */
(function () {
  function loadAll() {
    document.querySelectorAll('img[loading="lazy"]').forEach(function (im) { im.loading = "eager"; });
  }
  window.addEventListener("beforeprint", loadAll);
  window.addEventListener("load", function () { setTimeout(loadAll, 2500); });
})();
