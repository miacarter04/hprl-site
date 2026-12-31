/* =========================================================
   Shared header and footer.
   Edit the menu or footer HERE and it changes on every page.
   ========================================================= */
(function () {
  // Shown at the bottom of every page. Change this whenever you publish updates.
  var LAST_UPDATED = "December 2026";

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
