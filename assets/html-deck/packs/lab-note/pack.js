/* BuckMoon pack · 실험 노트 — wiring for live models.
   <div class="ln-lab" data-lab="name"> ... <input class="ln-rng" type="range" min max step value> ... </div>
   Register the model in the deck's own script:
     LabNote.register("name", function (value, lab) { ...redraw inside lab... });
   The pack fills the slider track, calls the model on every input, keeps keys inside the
   slider from turning the page, resets with R, and prints every model at its default value. */
(function () {
  "use strict";
  var models = {};
  function fill(rng) {
    var p = (rng.value - rng.min) / (rng.max - rng.min) * 100;
    rng.style.setProperty("--p", p + "%");
  }
  function run(lab) {
    var rng = lab.querySelector(".ln-rng");
    var fn = models[lab.getAttribute("data-lab")];
    if (!rng || !fn) return;
    fill(rng);
    fn(parseFloat(rng.value), lab);
  }
  function reset(lab) {
    var rng = lab.querySelector(".ln-rng");
    if (rng) { rng.value = rng.defaultValue; run(lab); }
  }
  document.querySelectorAll(".ln-lab").forEach(function (lab) {
    lab.setAttribute("data-interactive", "");
    var rng = lab.querySelector(".ln-rng");
    if (rng) rng.addEventListener("input", function () { run(lab); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.code !== "KeyR" || e.ctrlKey || e.metaKey || e.altKey) return;
    var cur = document.querySelector(".bm-scene.is-current");
    if (cur) cur.querySelectorAll(".ln-lab").forEach(reset);
  });
  window.addEventListener("beforeprint", function () { document.querySelectorAll(".ln-lab").forEach(reset); });
  window.LabNote = {
    register: function (name, fn) {
      models[name] = fn;
      document.querySelectorAll('.ln-lab[data-lab="' + name + '"]').forEach(run);
    },
    reset: reset
  };
})();
