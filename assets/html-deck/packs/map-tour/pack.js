/* BuckMoon pack · 지도 탐험 — camera.
   <div class="mt-map" data-cams="x,y,z; x,y,z; ...">  one camera per step (step 0, 1, 2 ...)
   Map units: 0..1600 x 0..900. z = zoom (1 = whole map).
   When a scene opens, its map starts from the previous scene's camera and flies to its own,
   so the class never loses its place. A .mt-minimap .view rect follows the camera. */
(function () {
  "use strict";
  var last = null;
  function cams(map) {
    return (map.getAttribute("data-cams") || "800,450,1").split(";").map(function (s) {
      var v = s.trim().split(",").map(parseFloat); return { x: v[0], y: v[1], z: v[2] || 1 };
    });
  }
  function set(scene, map, c, instant) {
    var svg = map.querySelector("svg");
    if (instant && svg) { svg.style.transition = "none"; }
    map.style.setProperty("--mt-x", c.x); map.style.setProperty("--mt-y", c.y); map.style.setProperty("--mt-z", c.z);
    if (instant && svg) { void svg.getBoundingClientRect(); svg.style.transition = ""; }
    var v = scene.querySelector(".mt-minimap .view");
    if (v) { var w = 1600 / c.z, h = 900 / c.z; v.setAttribute("x", c.x - w / 2); v.setAttribute("y", c.y - h / 2); v.setAttribute("width", w); v.setAttribute("height", h); }
  }
  function apply(scene, step) {
    var map = scene && scene.querySelector(".mt-map[data-cams]");
    if (!map) return;
    var list = cams(map), c = list[Math.min(step, list.length - 1)];
    if (last && last.scene !== scene) {
      set(scene, map, last.c, true);
      requestAnimationFrame(function () { set(scene, map, c, false); });
    } else set(scene, map, c, false);
    last = { scene: scene, c: c };
  }
  document.querySelectorAll(".mt-map[data-cams]").forEach(function (m) {
    var s = m.closest(".bm-scene"); set(s, m, cams(m)[0], true);
  });
  document.addEventListener("bm:step", function (e) { apply(e.detail.el, e.detail.step); });
  var st = window.BuckMoonDeck && window.BuckMoonDeck.state;
  if (st) { var cur = document.querySelector(".bm-scene.is-current"); if (cur) apply(cur, st.step || 0); }
})();
