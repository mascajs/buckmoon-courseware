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

     data-time="2"       planned minutes for a scene (presenter pace)
     <aside class="bm-notes"> teacher notes for a scene; never shown on the stage.
                         <p data-at="2"> inside it is highlighted at advance 2.

   Keys: → Space PageDown Enter = next · ← PageUp Backspace = back · Home/End
         F = fullscreen · E = typo-edit mode · P = presenter window · B = black screen
         Esc = leave the field / mode

   Events: document receives "bm:step" {scene, step, id, el} after every change,
   so a pack or scene script can drive its own state from the reveal step.
   ?bm-view=1 opens the deck as a bare preview (no controls, keys, or clicks);
   it follows postMessage {bm:"go", scene, step} from the presenter window. */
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
  var viewMode = /[?&]bm-view=1/.test(location.search);
  if (viewMode) root.classList.add("bm-view");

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
    doc.dispatchEvent(new CustomEvent("bm:step", { detail: {
      scene: state.scene, step: state.step, id: scenes[state.scene].id, el: scenes[state.scene] } }));
    if (typeof presenterSync === "function") presenterSync();
    if (updateHash !== false && !viewMode) {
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

  var presenterSync = null;
  if (viewMode) {
    window.addEventListener("message", function (e) {
      var d = e.data;
      if (d && d.bm === "go") go(d.scene, d.step);
    });
    fromHash();
    window.BuckMoonDeck = { go: go, state: state };
    return;
  }

  /* ---------- controls ---------- */
  var controls = doc.createElement("nav");
  controls.className = "bm-controls";
  controls.setAttribute("aria-label", "교안 조작");
  controls.setAttribute("data-bm-ui", "");
  controls.innerHTML =
    '<button type="button" data-act="prev" aria-label="이전">◀</button>' +
    '<button type="button" data-act="next" aria-label="다음">▶</button>' +
    '<button type="button" data-act="edit" aria-pressed="false">수정</button>' +
    '<button type="button" data-act="point" aria-pressed="false" title="L · 마우스를 따라 빨간 점이 나옵니다">빨간 점</button>' +
    '<button type="button" data-act="presenter">발표자</button>' +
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
    else if (act === "presenter") openPresenter();
    else if (act === "point") setLaserMode(!laserOn);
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
        if (el.closest("[data-no-edit],svg,button,script,style,[data-bm-ui],.bm-notes")) return;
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
      case "KeyP": openPresenter(); break;
      case "KeyB": setBlack(!black); break;
      case "KeyL": setLaserMode(!laserOn); break;
      case "Escape": if (editing) setEditing(false); break;
    }
  });

  // Click on the stage advances (not in edit mode, not on interactive content).
  deck.addEventListener("click", function (e) {
    if (editing || laserOn) return;
    if (e.target.closest("a,button,input,select,textarea,label,summary,[data-interactive]")) return;
    next();
  });

  /* ---------- black screen and laser (audience side) ---------- */
  var black = false;
  var blackout = doc.createElement("div");
  blackout.className = "bm-blackout";
  blackout.setAttribute("data-bm-ui", "");
  doc.body.appendChild(blackout);
  function setBlack(on) {
    black = on;
    root.classList.toggle("bm-black", on);
    if (typeof presenterSync === "function") presenterSync();
  }
  var laser = doc.createElement("div");
  laser.className = "bm-laser";
  laser.setAttribute("data-bm-ui", "");
  deck.appendChild(laser);
  var laserOn = false;
  function setLaserMode(on) {
    laserOn = on;
    root.classList.toggle("bm-pointing", on);
    var pb = controls.querySelector('[data-act="point"]');
    if (pb) pb.setAttribute("aria-pressed", String(on));
    if (!on) showLaser(null);
    if (typeof presenterSync === "function") presenterSync();
  }
  // In this window too: with the mode on, the red dot follows the mouse over the stage.
  doc.addEventListener("mousemove", function (e) {
    if (!laserOn) return;
    var r = deck.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) showLaser(null); else showLaser(x, y);
  });
  doc.addEventListener("mouseleave", function () { if (laserOn) showLaser(null); });
  function showLaser(x, y) {
    if (x == null) { laser.classList.remove("is-on"); return; }
    laser.style.left = (x * readPx("--bm-stage-w", 1920)) + "px";
    laser.style.top = (y * readPx("--bm-stage-h", 1080)) + "px";
    laser.classList.add("is-on");
  }

  /* ---------- presenter window ----------
     The audience window (this one) owns the deck. P opens a second window that
     shows the current and next state, notes, and timers; it only sends commands. */
  var pw = null;
  var timer = { start: 0, acc: 0, running: false, sceneStart: Date.now(), sceneIdx: -1 };
  var PCSS =
    "*{box-sizing:border-box}html,body{margin:0;height:100%;background:#15171a;color:#e9ecef;font:15px/1.5 " +
    "Paperlogy,Pretendard,'Malgun Gothic',system-ui,sans-serif}" +
    ".p{display:grid;height:100%;grid-template-columns:minmax(0,1.55fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;gap:14px;padding:14px}" +
    ".top{grid-column:1/-1;display:flex;align-items:center;gap:18px;font-variant-numeric:tabular-nums}" +
    ".top b{font-size:28px;letter-spacing:-.02em}.top .pace{padding:4px 10px;border-radius:6px;background:#2a2e33}" +
    ".top .pace.slow{background:#5a2d22;color:#ffc9b8}.top .pace.fast{background:#1f4636;color:#bff0d6}.top .sp{flex:1}" +
    ".cur{position:relative;display:flex;flex-direction:column;gap:8px;min-height:0}" +
    ".frame{position:relative;width:100%;aspect-ratio:16/9;background:#000;border-radius:8px;overflow:hidden;outline:2px solid #ffd24a}" +
    ".frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none}" +
    ".frame .hit{position:absolute;inset:0;cursor:default}.laser-on .frame .hit{cursor:crosshair}" +
    ".side{display:flex;flex-direction:column;gap:12px;min-height:0}.side .frame{outline-color:#3a3f45}" +
    ".lab{font-size:12px;letter-spacing:.08em;color:#9aa1a9}" +
    ".notes{flex:1;overflow:auto;background:#1d2024;border-radius:8px;padding:16px 18px;font-size:20px;line-height:1.6}" +
    ".notes p{margin:0 0 .7em}.notes [data-at]{opacity:.45}.notes [data-at].now{opacity:1;color:#ffd24a}.notes .none{color:#7b828a}" +
    ".bar{grid-column:1/-1;display:flex;gap:8px;flex-wrap:wrap}" +
    "button{font:600 15px/1 inherit;font-family:inherit;color:#fff;background:#2a2e33;border:1px solid #3a3f45;border-radius:8px;padding:11px 14px;cursor:pointer}" +
    "button:hover{background:#353a40}button[aria-pressed=true]{background:#ffd24a;color:#111;border-color:#ffd24a}" +
    "button.big{padding:11px 26px}";

  function baseUrl() {
    var u = location.href.split("#")[0];
    return u + (u.indexOf("?") < 0 ? "?" : "&") + "bm-view=1";
  }
  function nextState() {
    if (state.step < maxStep(scenes[state.scene])) return { scene: state.scene, step: state.step + 1 };
    if (state.scene < scenes.length - 1) return { scene: state.scene + 1, step: 0 };
    return null;
  }
  function fmt(ms) {
    var s = Math.max(0, Math.round(ms / 1000));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  function elapsed() { return timer.acc + (timer.running ? Date.now() - timer.start : 0); }
  function plannedUntil(idx) {
    var m = 0;
    for (var i = 0; i < idx; i++) m += parseFloat(scenes[i].getAttribute("data-time")) || 0;
    return m * 60000;
  }

  function openPresenter() {
    if (pw && !pw.closed) { pw.focus(); return; }
    pw = window.open("", "bm-presenter-" + deckId, "width=1280,height=800");
    if (!pw) return;
    var d = pw.document;
    d.open();
    d.write('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>발표자 · ' +
      (doc.title || "교안") + '</title><style>' + PCSS + '</style></head><body><div class="p">' +
      '<div class="top"><b data-el="clock">0:00</b><button data-act="timer">시작</button>' +
      '<button data-act="treset">0으로</button><span class="pace" data-el="pace">예정 시간 없음</span>' +
      '<span class="sp"></span><span data-el="pos"></span><span data-el="now"></span></div>' +
      '<div class="cur"><span class="lab">지금 화면</span><div class="frame"><iframe data-el="cur" tabindex="-1"></iframe>' +
      '<div class="hit" data-el="hit"></div></div></div>' +
      '<div class="side"><span class="lab">다음</span><div class="frame"><iframe data-el="nxt" tabindex="-1"></iframe></div>' +
      '<span class="lab">강사 노트</span><div class="notes" data-el="notes"></div></div>' +
      '<div class="bar"><button class="big" data-act="prev">◀ 이전</button><button class="big" data-act="next">다음 ▶</button>' +
      '<button data-act="laser" aria-pressed="false" title="켜고 왼쪽 지금 화면 위에서 마우스를 움직이면 프로젝터 화면에 빨간 점이 따라갑니다">빨간 점으로 가리키기 (L)</button>' +
      '<button data-act="black" aria-pressed="false" title="프로젝터 화면을 잠깐 까맣게 가립니다. 다시 누르면 돌아옵니다">화면 가리기 (B)</button>' +
      '<button data-act="sync">청중 화면 다시 맞추기</button></div></div></body></html>');
    d.close();
    var $ = function (n) { return d.querySelector('[data-el="' + n + '"]'); };
    var src = baseUrl();
    $("cur").src = src + "#" + scenes[state.scene].id;
    $("nxt").src = src;
    function setLaser(on) { setLaserMode(on); }
    function cmd(act) {
      if (act === "prev") prev();
      else if (act === "next") next();
      else if (act === "laser") setLaser(!laserOn);
      else if (act === "black") setBlack(!black);
      else if (act === "sync") { render(); presenterSync(true); }
      else if (act === "timer") {
        if (timer.running) { timer.acc = elapsed(); timer.running = false; }
        else { timer.start = Date.now(); timer.running = true; }
      } else if (act === "treset") { timer.acc = 0; timer.start = Date.now(); }
      tick();
    }
    d.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (b) cmd(b.getAttribute("data-act"));
    });
    d.addEventListener("keydown", function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var map = { ArrowRight: "next", PageDown: "next", Space: "next", Enter: "next",
        ArrowLeft: "prev", PageUp: "prev", Backspace: "prev", KeyL: "laser", KeyB: "black", KeyT: "timer" };
      if (map[e.code]) { e.preventDefault(); cmd(map[e.code]); }
    });
    var hit = $("hit");
    hit.addEventListener("mousemove", function (e) {
      if (!laserOn) return;
      var r = hit.getBoundingClientRect();
      showLaser((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    });
    hit.addEventListener("mouseleave", function () { showLaser(null); });
    hit.addEventListener("click", function () { if (!laserOn) next(); });
    [$("cur"), $("nxt")].forEach(function (f) { f.addEventListener("load", function () { presenterSync(true); }); });
    if (!timer.running && !timer.acc) { timer.start = Date.now(); timer.running = true; }
    clearInterval(openPresenter.iv);
    openPresenter.iv = setInterval(function () { if (!pw || pw.closed) clearInterval(openPresenter.iv); else tick(); }, 500);
    presenterSync(true);
  }

  function tick() {
    if (!pw || pw.closed) return;
    var d = pw.document;
    var $ = function (n) { return d.querySelector('[data-el="' + n + '"]'); };
    var el = elapsed();
    $("clock").textContent = fmt(el);
    d.querySelector('[data-act="timer"]').textContent = timer.running ? "멈춤" : "시작";
    var now = new Date();
    $("now").textContent = now.getHours() + ":" + String(now.getMinutes()).padStart(2, "0");
    var hasPlan = scenes.some(function (s) { return s.hasAttribute("data-time"); });
    var pace = $("pace");
    if (!hasPlan) { pace.textContent = "예정 시간 없음"; pace.className = "pace"; return; }
    var lo = plannedUntil(state.scene), hi = plannedUntil(state.scene + 1);
    var total = plannedUntil(scenes.length);
    if (el > hi + 30000) { pace.textContent = "예정보다 " + fmt(el - hi) + " 늦음"; pace.className = "pace slow"; }
    else if (el < lo - 30000) { pace.textContent = "예정보다 " + fmt(lo - el) + " 빠름"; pace.className = "pace fast"; }
    else { pace.textContent = "예정대로 · 전체 " + fmt(total); pace.className = "pace"; }
  }

  presenterSync = function (force) {
    if (!pw || pw.closed) return;
    var d = pw.document;
    var $ = function (n) { return d.querySelector('[data-el="' + n + '"]'); };
    var cur = $("cur"), nxt = $("nxt");
    if (cur && cur.contentWindow) cur.contentWindow.postMessage({ bm: "go", scene: state.scene, step: state.step }, "*");
    var n = nextState();
    if (nxt && nxt.contentWindow) {
      if (n) nxt.contentWindow.postMessage({ bm: "go", scene: n.scene, step: n.step }, "*");
      nxt.style.visibility = n ? "visible" : "hidden";
    }
    $("pos").textContent = (state.scene + 1) + " / " + scenes.length + (state.step ? " · " + state.step + "단계" : "");
    d.querySelector('[data-act="black"]').setAttribute("aria-pressed", String(black));
    d.querySelector('[data-act="laser"]').setAttribute("aria-pressed", String(laserOn));
    d.body.classList.toggle("laser-on", laserOn);
    var notes = scenes[state.scene].querySelector(".bm-notes");
    var box = $("notes");
    if (force || box.getAttribute("data-for") !== scenes[state.scene].id) {
      box.innerHTML = notes ? notes.innerHTML : '<p class="none">이 장에는 노트가 없습니다.</p>';
      box.setAttribute("data-for", scenes[state.scene].id);
    }
    box.querySelectorAll("[data-at]").forEach(function (p) {
      p.classList.toggle("now", parseInt(p.getAttribute("data-at"), 10) === state.step);
    });
    tick();
  };

  window.addEventListener("beforeunload", function () { if (pw && !pw.closed) pw.close(); });

  fromHash();

  window.BuckMoonDeck = { next: next, prev: prev, go: go, state: state, setEditing: setEditing,
    openPresenter: openPresenter, setBlack: setBlack, setLaserMode: setLaserMode };
})();
