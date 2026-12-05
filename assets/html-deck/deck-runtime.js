/* BuckMoon HTML deck runtime — navigation, reveal steps, typo-edit mode.
   No dependencies. Works from file:// and offline.

   Markup contract
     <main class="bm-deck" data-deck-id="unique-lesson-id"> ... </main>
     <section class="bm-scene" id="s01" data-layout="compare"> ... </section>
     data-step="N"       shown from advance N of the scene (1, 2, 3 ...)
     data-step-out="N"   hidden again from advance N (replace one state with another)
     data-focus="N"      at advance N this element is the focus; other revealed parts dim
     data-motion="rise|from-left|grow|wipe|draw"   how a step enters (default fade)
     data-edit           force a text element to be editable in typo-edit mode
     data-no-edit        exclude an element and its children from typo-edit mode

   Keys: → Space PageDown Enter = next · ← PageUp Backspace = back · Home/End
         F = fullscreen · E = typo-edit mode · Esc = leave the field / mode */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var deck = doc.querySelector(".bm-deck");
  if (!deck) return;

  // Elements present when the deck loads. Anything added later (browser extensions,
  // the runtime's own controls) is left out of a downloaded copy.
  var initialNodes = new WeakSet();
  root.querySelectorAll("*").forEach(function (n) { initialNodes.add(n); });
  initialNodes.add(root);

  root.classList.add("bm-js");

  var scenes = Array.prototype.slice.call(deck.querySelectorAll(".bm-scene"));
  scenes.forEach(function (scene, i) {
    if (!scene.id) scene.id = "s" + String(i + 1).padStart(2, "0");
  });

  var deckId = deck.getAttribute("data-deck-id") || (location.pathname.split("/").pop() || "deck");
  var storeKey = "bm-edit:" + deckId;
  var state = { scene: 0, step: 0 };

  /* ---------- stage scaling ---------- */
  function readPx(name, fallback) {
    var v = parseFloat(getComputedStyle(root).getPropertyValue(name));
    return isFinite(v) && v > 0 ? v : fallback;
  }
  function fit() {
    var w = readPx("--bm-stage-w", 1920);
    var h = readPx("--bm-stage-h", 1080);
    var s = Math.min(window.innerWidth / w, window.innerHeight / h);
    deck.style.setProperty("--bm-scale", String(s));
  }
  window.addEventListener("resize", fit);
  fit();

  /* ---------- steps ---------- */
  function maxStep(scene) {
    var max = 0;
    scene.querySelectorAll("[data-step],[data-step-out],[data-focus]").forEach(function (el) {
      ["data-step", "data-step-out", "data-focus"].forEach(function (a) {
        var n = parseInt(el.getAttribute(a), 10);
        if (n > max) max = n;
      });
    });
    return max;
  }

  function hide(el, hidden) {
    // Only touch state the runtime set itself (data-bm-hid), never author markup.
    if (hidden) {
      if (el.hasAttribute("data-bm-hid")) return;
      if (el.hasAttribute("aria-hidden") || el.hasAttribute("inert")) return;
      el.setAttribute("aria-hidden", "true");
      el.setAttribute("inert", "");
      el.setAttribute("data-bm-hid", "");
    } else if (el.hasAttribute("data-bm-hid")) {
      el.removeAttribute("aria-hidden");
      el.removeAttribute("inert");
      el.removeAttribute("data-bm-hid");
    }
  }

  function applyStep(scene, step) {
    var focusing = false;
    scene.querySelectorAll("[data-step]").forEach(function (el) {
      var shown = step >= parseInt(el.getAttribute("data-step"), 10);
      el.classList.toggle("is-shown", shown);
      hide(el, !shown);
    });
    scene.querySelectorAll("[data-step-out]").forEach(function (el) {
      var gone = step >= parseInt(el.getAttribute("data-step-out"), 10);
      el.classList.toggle("is-gone", gone);
      if (gone) hide(el, true);
      else if (!el.hasAttribute("data-step") || el.classList.contains("is-shown")) hide(el, false);
    });
    scene.querySelectorAll("[data-focus]").forEach(function (el) {
      var on = step === parseInt(el.getAttribute("data-focus"), 10);
      el.classList.toggle("is-focus", on);
      if (on) focusing = true;
    });
    scene.classList.toggle("is-focusing", focusing);
  }

  function render(updateHash) {
    scenes.forEach(function (scene, i) {
      var current = i === state.scene;
      scene.classList.toggle("is-current", current);
      hide(scene, !current);
      if (current) applyStep(scene, state.step);
    });
    if (updateHash !== false) {
      var hash = "#" + scenes[state.scene].id + (state.step ? "." + state.step : "");
      if (location.hash !== hash) history.replaceState(null, "", hash);
    }
  }

  function go(sceneIndex, step) {
    state.scene = Math.max(0, Math.min(scenes.length - 1, sceneIndex));
    state.step = Math.max(0, Math.min(maxStep(scenes[state.scene]), step));
    render();
  }
  function next() {
    if (state.step < maxStep(scenes[state.scene])) go(state.scene, state.step + 1);
    else if (state.scene < scenes.length - 1) go(state.scene + 1, 0);
  }
  function prev() {
    if (state.step > 0) go(state.scene, state.step - 1);
    else if (state.scene > 0) go(state.scene - 1, maxStep(scenes[state.scene - 1]));
  }

  function fromHash() {
    var m = /^#([^.]+)(?:\.(\d+))?$/.exec(decodeURIComponent(location.hash));
    if (!m) return go(0, 0);
    var i = scenes.findIndex(function (s) { return s.id === m[1]; });
    go(i < 0 ? 0 : i, m[2] ? parseInt(m[2], 10) : 0);
  }
  window.addEventListener("hashchange", fromHash);

  /* ---------- controls ---------- */
  var controls = doc.createElement("nav");
  controls.className = "bm-controls";
  controls.setAttribute("aria-label", "교안 조작");
  controls.setAttribute("data-bm-ui", "");
  controls.innerHTML =
    '<button type="button" data-act="prev" aria-label="이전">◀</button>' +
    '<button type="button" data-act="next" aria-label="다음">▶</button>' +
    '<button type="button" data-act="edit" aria-pressed="false">수정</button>' +
    '<button type="button" data-act="full">전체화면</button>';
  doc.body.appendChild(controls);

  var hideTimer;
  function poke() {
    controls.classList.add("is-visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { controls.classList.remove("is-visible"); }, 2200);
  }
  doc.addEventListener("mousemove", poke);
  doc.addEventListener("touchstart", poke, { passive: true });

  function toggleFull() {
    if (doc.fullscreenElement) doc.exitFullscreen();
    else if (root.requestFullscreen) root.requestFullscreen();
  }

  controls.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "prev") prev();
    else if (act === "next") next();
    else if (act === "edit") setEditing(!editing);
    else if (act === "full") toggleFull();
  });

  /* ---------- typo-edit mode ---------- */
  var TEXT_SELECTOR = "h1,h2,h3,h4,h5,h6,p,li,dt,dd,th,td,figcaption,blockquote,caption,label,.bm-label,.bm-big,.bm-source,[data-edit]";
  var editing = false;
  var editables = [];
  var originals = new Map();
  var resetArmed = false;

  function collectEditables() {
    var list = [];
    scenes.forEach(function (scene) {
      var candidates = Array.prototype.slice.call(scene.querySelectorAll(TEXT_SELECTOR));
      var idx = 0;
      candidates.forEach(function (el) {
        if (el.closest("[data-no-edit],svg,button,script,style,[data-bm-ui]")) return;
        var hasInner = candidates.some(function (other) { return other !== el && el.contains(other); });
        if (hasInner && !el.hasAttribute("data-edit")) return;
        if (!el.textContent.trim()) return;
        el.setAttribute("data-bm-key", scene.id + ":" + idx++);
        list.push(el);
      });
    });
    return list;
  }

  function readStore() {
    try { return JSON.parse(localStorage.getItem(storeKey) || "{}"); } catch (e) { return {}; }
  }
  function writeStore(data) {
    try {
      if (Object.keys(data).length) localStorage.setItem(storeKey, JSON.stringify(data));
      else localStorage.removeItem(storeKey);
      return true;
    } catch (e) { return false; }
  }

  editables = collectEditables();
  editables.forEach(function (el) { originals.set(el.getAttribute("data-bm-key"), el.textContent); });

  // Re-apply saved typo fixes only where the original text still matches.
  (function applySaved() {
    var saved = readStore();
    editables.forEach(function (el) {
      var rec = saved[el.getAttribute("data-bm-key")];
      if (rec && rec.o === el.textContent) {
        el.textContent = rec.t;
        el.setAttribute("data-bm-edited", "");
      }
    });
  })();

  var bar = doc.createElement("div");
  bar.className = "bm-edit-bar";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "수정 모드");
  bar.setAttribute("data-bm-ui", "");
  bar.innerHTML =
    '<span data-msg>수정 모드 · 글자를 눌러 고치고 Enter로 마칩니다</span>' +
    '<button type="button" data-act="download">수정본 내려받기</button>' +
    '<button type="button" data-act="reset">원래대로</button>' +
    '<button type="button" data-act="done">끝내기</button>';
  doc.body.appendChild(bar);
  var msg = bar.querySelector("[data-msg]");

  function editedCount() {
    return editables.filter(function (el) {
      return el.textContent !== originals.get(el.getAttribute("data-bm-key"));
    }).length;
  }
  function updateMsg(note) {
    var n = editedCount();
    msg.textContent = note || ("수정 모드 · 글자를 눌러 고치고 Enter로 마칩니다" + (n ? " · 고친 곳 " + n + "개 (이 브라우저에 저장됨)" : ""));
  }

  var plainOnly = (function () {
    var t = doc.createElement("div");
    t.contentEditable = "plaintext-only";
    return t.contentEditable === "plaintext-only";
  })();

  function setEditing(on) {
    editing = on;
    root.classList.toggle("bm-editing", on);
    controls.querySelector('[data-act="edit"]').setAttribute("aria-pressed", String(on));
    editables.forEach(function (el) {
      if (on) {
        el.setAttribute("contenteditable", plainOnly ? "plaintext-only" : "true");
        el.setAttribute("spellcheck", "true");
        el.setAttribute("data-bm-editable", "");
      } else {
        el.removeAttribute("contenteditable");
        el.removeAttribute("spellcheck");
        el.removeAttribute("data-bm-editable");
      }
    });
    if (!on && doc.activeElement && doc.activeElement.blur) doc.activeElement.blur();
    resetArmed = false;
    updateMsg();
  }

  function save(el) {
    var key = el.getAttribute("data-bm-key");
    var original = originals.get(key);
    var data = readStore();
    if (el.textContent === original) {
      delete data[key];
      el.removeAttribute("data-bm-edited");
    } else {
      data[key] = { o: original, t: el.textContent };
      el.setAttribute("data-bm-edited", "");
    }
    if (!writeStore(data)) updateMsg("이 브라우저에서는 저장할 수 없습니다. '수정본 내려받기'로 파일을 받아 두세요.");
    else updateMsg();
  }

  var beforeEdit = "";
  deck.addEventListener("focusin", function (e) {
    if (editing && e.target.hasAttribute("data-bm-editable")) beforeEdit = e.target.textContent;
  });
  deck.addEventListener("focusout", function (e) {
    if (editing && e.target.hasAttribute("data-bm-editable")) save(e.target);
  });
  deck.addEventListener("paste", function (e) {
    if (!editing || plainOnly) return;
    e.preventDefault();
    var text = (e.clipboardData || window.clipboardData).getData("text/plain").replace(/\s*\n\s*/g, " ");
    doc.execCommand("insertText", false, text);
  });
  deck.addEventListener("keydown", function (e) {
    if (!editing || !e.target.hasAttribute("data-bm-editable")) return;
    if (e.key === "Enter") { e.preventDefault(); e.target.blur(); }
    if (e.key === "Escape") { e.preventDefault(); e.target.textContent = beforeEdit; e.target.blur(); }
  });

  function download() {
    if (doc.activeElement && doc.activeElement.blur) doc.activeElement.blur();
    var foreign = [];
    root.querySelectorAll("*").forEach(function (n) {
      if (!initialNodes.has(n) && initialNodes.has(n.parentNode)) foreign.push(n);
    });
    foreign.forEach(function (n) { n.setAttribute("data-bm-strip", ""); });
    var clone = root.cloneNode(true);
    foreign.forEach(function (n) { n.removeAttribute("data-bm-strip"); });
    clone.querySelectorAll("[data-bm-strip]").forEach(function (n) { n.remove(); });
    clone.classList.remove("bm-js", "bm-editing");
    if (!clone.getAttribute("class")) clone.removeAttribute("class");
    clone.querySelectorAll("[data-bm-ui]").forEach(function (n) { n.remove(); });
    clone.querySelectorAll("[data-bm-hid]").forEach(function (n) {
      ["aria-hidden", "inert", "data-bm-hid"].forEach(function (a) { n.removeAttribute(a); });
    });
    clone.querySelectorAll("[data-bm-editable],[data-bm-key],[data-bm-edited],.is-current,.is-shown,.is-gone,.is-focus,.is-focusing").forEach(function (n) {
      ["contenteditable", "data-bm-editable", "data-bm-key", "data-bm-edited", "spellcheck"].forEach(function (a) { n.removeAttribute(a); });
      n.classList.remove("is-current", "is-shown", "is-gone", "is-focus", "is-focusing");
      if (!n.getAttribute("class")) n.removeAttribute("class");
    });
    var d = clone.querySelector(".bm-deck");
    if (d) d.style.removeProperty("--bm-scale");
    if (d && !d.getAttribute("style")) d.removeAttribute("style");
    var html = "<!DOCTYPE html>\n" + clone.outerHTML;
    var blob = new Blob([html], { type: "text/html;charset=utf-8" });
    var a = doc.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = decodeURIComponent(location.pathname.split("/").pop() || "lesson.html");
    doc.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
    updateMsg("수정본을 내려받았습니다. 기존 파일과 바꿔 쓰면 다른 컴퓨터에서도 고친 내용이 보입니다.");
  }

  function reset() {
    if (!resetArmed) {
      resetArmed = true;
      updateMsg("한 번 더 누르면 고친 내용을 모두 지우고 처음 글자로 돌아갑니다.");
      return;
    }
    editables.forEach(function (el) {
      el.textContent = originals.get(el.getAttribute("data-bm-key"));
      el.removeAttribute("data-bm-edited");
    });
    writeStore({});
    resetArmed = false;
    updateMsg("처음 글자로 되돌렸습니다.");
  }

  bar.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var act = b.getAttribute("data-act");
    if (act !== "reset") resetArmed = false;
    if (act === "download") download();
    else if (act === "reset") reset();
    else if (act === "done") setEditing(false);
  });

  /* ---------- keyboard ---------- */
  function typingTarget(t) {
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  }
  doc.addEventListener("keydown", function (e) {
    if (typingTarget(e.target) || e.altKey || e.ctrlKey || e.metaKey) return;
    switch (e.code) {
      case "ArrowRight": case "PageDown": case "Space": case "Enter": case "NumpadEnter":
        if (e.target.closest && e.target.closest("button")) return;
        e.preventDefault(); next(); break;
      case "ArrowLeft": case "PageUp": case "Backspace":
        e.preventDefault(); prev(); break;
      case "Home": e.preventDefault(); go(0, 0); break;
      case "End": e.preventDefault(); go(scenes.length - 1, maxStep(scenes[scenes.length - 1])); break;
      case "KeyF": toggleFull(); break;
      case "KeyE": setEditing(!editing); break;
      case "Escape": if (editing) setEditing(false); break;
    }
  });

  // Click on the stage advances (not in edit mode, not on interactive content).
  deck.addEventListener("click", function (e) {
    if (editing) return;
    if (e.target.closest("a,button,input,select,textarea,label,summary,[data-interactive]")) return;
    next();
  });

  fromHash();

  window.BuckMoonDeck = { next: next, prev: prev, go: go, state: state, setEditing: setEditing };
})();
