/* BuckMoon pack · 코드 따라하기 — runner state from the reveal step.
   A .cf-run element holds a script and a stage.
     [data-line="n"]  block n runs at advance n (it also needs data-focus="n" so the
                      runtime counts the step)
     [data-seg="n"]   a path drawn when block n runs (give it pathLength="1")
     .cf-bot          the robot; data-poses on .cf-run lists "x,y,deg" per advance, ";"-separated
   Without JavaScript and in print, the finished run is shown. */
(function () {
  "use strict";
  function apply(run, at) {
    run.querySelectorAll("[data-line]").forEach(function (el) {
      var n = parseInt(el.getAttribute("data-line"), 10);
      el.classList.toggle("is-done", n < at);
      el.classList.toggle("is-now", n === at);
    });
    run.querySelectorAll("[data-seg]").forEach(function (el) {
      el.classList.toggle("is-drawn", parseInt(el.getAttribute("data-seg"), 10) <= at);
    });
    var poses = (run.getAttribute("data-poses") || "").split(";").map(function (p) { return p.trim().split(",").map(Number); });
    var bot = run.querySelector(".cf-bot");
    var p = poses[Math.min(at, poses.length - 1)];
    if (bot && p && p.length === 3) bot.style.transform = "translate(" + p[0] + "px," + p[1] + "px) rotate(" + p[2] + "deg)";
  }
  var deck = window.BuckMoonDeck;
  document.querySelectorAll(".cf-run").forEach(function (run) {
    run.classList.add("cf-run-live");
    var scene = run.closest(".bm-scene");
    var current = deck && scene && scene.classList.contains("is-current");
    apply(run, current ? deck.state.step : 0);
  });
  document.addEventListener("bm:step", function (e) {
    e.detail.el.querySelectorAll(".cf-run").forEach(function (run) { apply(run, e.detail.step); });
  });
})();
