(function () {
  var taste = document.getElementById("taste");
  if (taste) taste.remove();

  var navLinks = document.querySelector(".nav-links");
  if (navLinks) {
    navLinks.innerHTML =
      '<li><a href="#pond">' + "\u9752\u3044\u6c60" + "</a></li>" +
      '<li><a href="#lavender">' + "\u30e9\u30d9\u30f3\u30c0\u30fc" + "</a></li>" +
      '<li><a href="#fields">' + "\u98a8\u666f" + "</a></li>" +
      '<li><a href="#ride">' + "\u4e57\u99ac" + "</a></li>" +
      '<li><a href="#gallery">' + "\u8a18\u61b6" + "</a></li>";
  }

  var introText = document.querySelector(".intro .body-text");
  if (introText) {
    introText.textContent =
      "\u7f8e\u7422\u306e\u9752\u3044\u6c60\u3001\u5bcc\u826f\u91ce\u306e\u30e9\u30d9\u30f3\u30c0\u30fc\u7551\u3001\u4e18\u3092\u8d8a\u3048\u308b\u9053\u3001\u6728\u6f0f\u308c\u65e5\u306e\u4e57\u99ac\u9053\u3002\u5199\u771f\u306b\u6b8b\u3063\u305f\u666f\u8272\u3068\u3001\u305d\u306e\u3042\u3044\u3060\u306b\u3042\u3063\u305f\u6642\u9593\u3092\u3001\u4e00\u679a\u306e\u30da\u30fc\u30b8\u306b\u307e\u3068\u3081\u307e\u3057\u305f\u3002";
  }

  var meta = document.querySelector('meta[name="description"]');
  if (meta) {
    meta.setAttribute(
      "content",
      "\u9752\u3044\u6c60\u3001\u30e9\u30d9\u30f3\u30c0\u30fc\u3001\u4e57\u99ac\u3002\u5317\u6d77\u9053\u306b\u6b8b\u3057\u305f\u3001\u3072\u3068\u590f\u306e\u65c5\u306e\u8a18\u9332\u3002"
    );
  }

  var pondImg = document.querySelector("#pond .moment-visual img");
  if (pondImg) {
    pondImg.src = "S__203636752_0.jpg";
    pondImg.alt = "\u9752\u3044\u6c60\u306e\u5168\u666f";
  }

  function makeShot(src, alt, wide) {
    return (
      '<div class="shot' +
      (wide ? " wide" : "") +
      '"><img src="' +
      src +
      '" alt="' +
      alt +
      '" loading="lazy" /></div>'
    );
  }

  var pond = document.getElementById("pond");
  if (pond && !document.getElementById("pond-strip")) {
    var pondStrip = document.createElement("section");
    pondStrip.id = "pond-strip";
    pondStrip.className = "photo-strip section-pad";
    pondStrip.innerHTML =
      '<div class="strip-grid">' +
      makeShot("39775_0.jpg", "\u9752\u3044\u6c60\u306e\u5e83\u304c\u308a", true) +
      makeShot("39774_0.jpg", "\u7acb\u3061\u67af\u308c\u306e\u6728\u3005", false) +
      makeShot("S__203636753_0.jpg", "\u6c34\u9762\u306b\u6620\u308b\u5e79", false) +
      "</div>";
    pond.insertAdjacentElement("afterend", pondStrip);
  }

  var lavender = document.getElementById("lavender");
  if (lavender && !document.getElementById("lavender-strip")) {
    var lavStrip = document.createElement("section");
    lavStrip.id = "lavender-strip";
    lavStrip.className = "photo-strip section-pad strip--mist";
    lavStrip.innerHTML =
      '<div class="strip-grid strip-grid--four">' +
      makeShot("39777_0.jpg", "Farm Tomita", true) +
      makeShot("39779_0.jpg", "lavender yellow", false) +
      makeShot("39778_0.jpg", "flower field mountains", false) +
      makeShot("S__203636749_0.jpg", "looking at lavender", false) +
      "</div>";
    lavender.insertAdjacentElement("afterend", lavStrip);
  }

  var ride = document.getElementById("ride");
  if (ride && !document.getElementById("fields")) {
    var fields = document.createElement("section");
    fields.id = "fields";
    fields.className = "fields section-pad";
    fields.innerHTML =
      '<p class="eyebrow reveal">Open landscape</p>' +
      '<h2 class="display reveal">' +
      "\u8272\u306e\u5e2f\u304c\u3001<br />\u4e18\u307e\u3067\u7d9a\u304f\u3002" +
      "</h2>" +
      '<p class="body-text reveal">' +
      "\u8d64\u3001\u6a59\u3001\u9ec4\u3001\u7d2b\u3002\u82b1\u7551\u306e\u5411\u3053\u3046\u306b\u5c71\u4e26\u307f\u3002\u9053\u306f\u6ce2\u306e\u3088\u3046\u306b\u4e18\u3092\u8d8a\u3048\u3001\u5317\u306e\u7a7a\u306e\u4e0b\u3078\u7d9a\u3044\u3066\u3044\u307e\u3057\u305f\u3002" +
      "</p>" +
      '<div class="fields-grid">' +
      makeShot("39780_0.jpg", "flower field overview", true) +
      makeShot("39781_0.jpg", "flower bands mountains", true) +
      makeShot("S__203636741_0.jpg", "rolling road", true) +
      "</div>";
    ride.insertAdjacentElement("beforebegin", fields);
  }

  var ridingGrid = document.querySelector(".riding-grid");
  if (ridingGrid) {
    ridingGrid.innerHTML =
      makeShot("S__203554903_0.jpg", "trail riders", false) +
      makeShot("S__203554887_0.jpg", "riding group", false) +
      makeShot("S__203554891_0.jpg", "green path group", false) +
      makeShot("S__203554840_0.jpg", "white horse", false) +
      makeShot("S__203554905_0.jpg", "smiling rider", false) +
      makeShot("S__203554899_0.jpg", "forest ride", false);
  }

  var mosaic = document.querySelector(".mosaic");
  if (mosaic) {
    var gallery = [
      ["39775_0.jpg", "blue pond wide"],
      ["39776_0.jpg", "lavender hill"],
      ["39780_0.jpg", "flower field"],
      ["S__203636752_0.jpg", "pond forest"],
      ["39777_0.jpg", "Farm Tomita"],
      ["S__203636741_0.jpg", "hill road"],
      ["39781_0.jpg", "flower bands"],
      ["S__203554903_0.jpg", "riding trail"],
      ["39779_0.jpg", "lavender yellow"],
      ["S__203554975_0.jpg", "grey horse"],
      ["S__203554830_0.jpg", "smile horse"],
      ["39778_0.jpg", "field mountains"],
      ["S__203554821_0.jpg", "with horse"],
      ["S__203636749_0.jpg", "lavender view"],
      ["39774_0.jpg", "blue water"],
      ["S__203554891_0.jpg", "riding line"]
    ];
    mosaic.innerHTML = gallery
      .map(function (item) {
        return (
          '<div class="tile"><img src="' +
          item[0] +
          '" alt="' +
          item[1] +
          '" loading="lazy" /></div>'
        );
      })
      .join("");
  }

  var closingImg = document.querySelector(".closing-media img");
  if (closingImg) {
    closingImg.src = "39780_0.jpg";
    closingImg.alt = "flower landscape";
  }

  var nav = document.getElementById("nav");
  var onScroll = function () {
    nav.classList.toggle("scrolled", window.scrollY > 48);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18, rootMargin: "0px 0px -6% 0px" }
  );

  document.querySelectorAll(".reveal, .moment, .shot, .tile").forEach(function (el, i) {
    if (el.classList.contains("shot") || el.classList.contains("tile")) {
      el.style.transitionDelay = (i % 5) * 0.07 + "s";
    }
    io.observe(el);
  });

  var lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  var lightboxImg = lightbox.querySelector("img");

  var openLightbox = function (src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  var closeLightbox = function () {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  };

  document
    .querySelectorAll(".tile img, .shot img, .together-frame img, .moment-visual img")
    .forEach(function (img) {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function () {
        openLightbox(img.currentSrc || img.src, img.alt);
      });
    });

  lightbox.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
})();
