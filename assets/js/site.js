(function () {
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- Scroll to read more ---------- */

  // Split long text into one block per "##" heading, so each can appear on scroll
  document.querySelectorAll(".story").forEach(function (story) {
    var block = null;
    Array.prototype.slice.call(story.children).forEach(function (el) {
      if (!block || el.tagName === "H2") {
        block = document.createElement("section");
        block.className = "chapter reveal";
        story.insertBefore(block, el);
      }
      block.appendChild(el);
    });
  });

  var items = document.querySelectorAll(".reveal");
  if (!still && "IntersectionObserver" in window) {
    root.classList.add("js");
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        seen.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    items.forEach(function (el) { seen.observe(el); });
  }

  // Reading progress bar
  var bar = document.querySelector(".progress");
  if (bar) {
    var update = function () {
      var room = root.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (room > 0 ? window.scrollY / room : 0) + ")";
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }
})();
