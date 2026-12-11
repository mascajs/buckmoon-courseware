# HTML deck runtime

Every BuckMoon HTML lesson deck starts from the runtime in `assets/html-deck/`. It supplies mechanics only: stage scaling, scene and reveal states, layout skeletons that share names with the PPTX layouts, motion attributes, controls, and the typo-edit mode. The project's look (color, type, motif, imagery) stays in the deck's own token block and scene CSS, chosen through [visual-layout-motion-library.md](visual-layout-motion-library.md).

The runtime has no dependencies and works from `file://`, offline, in Chrome, Edge, Safari, and Firefox. It is the same in Codex and Claude Code.

## Files

| File | Role |
|---|---|
| `assets/html-deck/deck-runtime.css` | stage, scene states, layout skeletons, motion, controls, edit-mode styling, print fallback |
| `assets/html-deck/deck-runtime.js` | navigation, reveal steps, URL state, fullscreen, typo-edit mode, presenter window, black screen, laser |
| `assets/html-deck/packs/<pack>/` | design packs: a whole-deck device with all layouts designed (`PACK.md`, `pack.css`, `pack.js`, `sample.html`) |
| `scripts/inline-deck.mjs` | inlines the runtime into one self-contained HTML file for delivery |

Build in the private build directory with linked runtime files, then deliver one inlined file:

```text
node <skill-root>/scripts/inline-deck.mjs <build>/lesson.html <output>/<lesson-name>.html
```

Do not edit the runtime files to restyle one lesson. Override `--bm-*` tokens and add scene CSS in the deck. If a lesson truly needs a runtime change, make it in the private build copy and record why.

## Markup contract

```html
<html lang="ko">
<link rel="stylesheet" href="deck-runtime.css">
<style>:root { --bm-paper: …; --bm-ink: …; --bm-accent: …; --bm-font-body: …; }</style>
<main class="bm-deck" data-deck-id="<stable-lesson-id>">
  <section class="bm-scene" id="<scene-id>" data-layout="<layout>"> … </section>
</main>
<script src="deck-runtime.js"></script>
```

- `data-deck-id` must be unique per lesson; typo-edit storage is keyed to it.
- Scene `id` values become URL anchors (`#compare.2` = scene `compare`, advance 2). Use meaningful ids that survive reordering; they are not shown to students.
- Every scene centers its content vertically by default. This is a fixed user rule; do not override it to push content to the top.
- The stage defaults to 1920×1080 (16:9). Change `--bm-stage-w/h` only when the display or the source template requires it.
- Without JavaScript, scenes read top to bottom with all content visible. Print shows every scene and every step on its own page.

## Design packs

A pack is one teaching device carried through the whole deck, with every layout already designed in it. Start from a pack when one fits the lesson; it gives a designed deck instead of bare skeletons. Read the pack's `PACK.md`, open its `sample.html`, and copy the structure and the device, not the sample lesson's content.

| Pack | Device | Fits |
|---|---|---|
| `code-follow` 코드 따라하기 | block runner: the script runs one block per advance while a robot draws on graph paper | block coding, educational robots, algorithms, first text code |
| `ai-chat` AI 대화 | one chat window: a request goes in, the answer comes back, the revised request (added words lit, cut words struck) changes the answer | AI-assisted lesson prep, prompt writing, reviewing AI output, teacher training |
| `lab-note` 실험 노트 | measuring plate: the teacher drags a slider and the chart and drawing redraw on the spot; orange = the value changed now, cyan = the reference | variable-control experiments, proportion and functions, measurement and graphs |
| `proof-mark` 첨삭 교정지 | manuscript under a red pen: one correction mark per advance (strike, insert, ring, margin note) | sentence revision, spelling, writing assessment, peer feedback |
| `map-tour` 지도 탐험 | one map is the whole deck; each scene is a camera position that flies on from the last, with a minimap | local community, geography, historical routes, field-trip planning |
| `film-layer` 겹쳐 보기 필름 | clear films laid over a pencil base, one condition and one ink per film, lifted off again | change over time, before/after, layered comparisons |

- A supplied design file (e.g. a DESIGN.md from getdesign.md) changes only the pack's color and font tokens. Keep the device, the layouts, and the meaning of each color role.
- If no pack fits, build from the skeletons below and the visual library, and say so.
- Load order: `deck-runtime.css`, `pack.css`, the deck's own token block; `deck-runtime.js`, then `pack.js`.

## Layout names shared with PPTX

The same outline drives both formats. Record the layout name in the outline's composition field; use it as `data-layout` in HTML and as the slide layout name in PPTX ([pptx-layout-production.md](pptx-layout-production.md)).

| `data-layout` | Teaching intent (library §3) | HTML skeleton |
|---|---|---|
| `statement` | open, state a claim, section start | centered, one dominant element |
| `define` | define a concept | term + explanation / example, 5:7 columns |
| `evidence` | show evidence and interpretation | dominant figure 8 : interpretation 4 |
| `compare` | compare | aligned columns (`--cols`), rule above each |
| `sequence` | sequence or alternatives | `.bm-steps` numbered path (`--cols`) |
| `number` | highlight a number | `.bm-big` number with unit and comparison |
| `activity` | run an activity | task + material / response example, 6:6 |
| `split` | anything needing an asymmetric pair | `--left` / `--right` fractions |
| `pause` | pause or transition | centered, open space |

These are skeletons, not templates: proportions are defaults to adjust per scene, and a scene may use none of them. Use `.bm-cols` for the column grid, `.bm-label` and `.bm-source` for label and source roles.

## Reveal and motion attributes

Each attribute maps to the motion grammar in [visual-layout-motion-library.md](visual-layout-motion-library.md) §5. One advance produces one meaningful change; back reverses the current reveal before leaving the scene; the runtime enforces both.

| Attribute | Grammar | Effect |
|---|---|---|
| `data-step="N"` | Reveal | shown from advance N; before that it is invisible, `aria-hidden`, and `inert`, so a hidden answer cannot leak to screen readers or edit mode |
| `data-motion="rise"` / `from-left` / `grow` | Reveal, Assemble | how a step enters (default: fade) |
| `data-motion="wipe"` | Trace | left-to-right reveal of a line, bar, or phrase |
| `data-motion="draw"` + `pathLength="1"` on SVG shapes | Trace | strokes draw in reading order |
| `data-step-out="N"` + `.bm-swap` container | Transform, Compare/replace | one state replaces another in the same place |
| `data-focus="N"` | Focus | at advance N this element stays bright and the rest of the revealed scene dims |

Motion uses only `opacity`, `transform`, `clip-path`, and SVG stroke offset. `prefers-reduced-motion` removes all transitions but keeps staged disclosure. Mark interactive elements that should not advance the deck on click with `data-interactive`.

### Adding richer motion

Start from the attributes above; most lessons need nothing more. When a scene needs more (a simulation, a parameter slider, a stateful chart), write it in the deck's own script and keep the reveal contract. Optional sources, used only when installed:

| Need | Codex | Claude Code |
|---|---|---|
| Motion and micro-interaction principles | Hallmark `references/microinteractions.md`, `scroll-choreography.md` | same, or `frontend-design` |
| Review an animated scene for AI-looking effects | Unslop motion pass (`$unslop`) | Unslop (`/unslop`) |
| A video clip to embed, not deck motion | HyperFrames (`~/.agents/skills/hyperframes`) | HyperFrames |

Do not pull a JavaScript animation library from a CDN by default: classrooms are often offline. If one is essential, inline it and state its license. Never add looping or decorative motion that teaches nothing.

## Presenter window (always included)

`P` (or the `발표자` button) opens a second window for the teacher; the first window stays on the projector.

- **Shows:** the current state and the next state as live previews, the scene's teacher notes, elapsed time, the clock, and pace against the plan.
- **Notes:** write them in `<aside class="bm-notes">` inside each scene. They never appear on the stage, in edit mode, or in print. `<p data-at="2">` lights up at advance 2.
- **Plan:** `data-time="3"` on a scene sets its planned minutes; the window reports 예정보다 빠름/늦음.
- **Controls:** 이전·다음 (arrows, Space), 빨간 점으로 가리키기 `L` (move over the current preview; a red dot follows on the projector), 화면 가리기 `B` (blacks out the projector until pressed again), 타이머 `T`, 청중 화면 다시 맞추기.
- Notes are teacher text. For a student-only file, remove every `.bm-notes` before delivery.

## Typo-edit mode (always included)

Every HTML deck ships with a light edit mode so an instructor can fix a typo or a word in class without opening code.

- **Turn on:** the `수정` button in the auto-hiding control bar, or the `E` key. A yellow bar at the top shows the mode.
- **Edit:** click a title, sentence, list item, label, caption, or table cell and type. `Enter` finishes, `Esc` cancels that field. Paste is plain text only; new blocks and formatting cannot be created.
- **What is editable:** visible student text only. SVG, buttons, steps not yet revealed, and anything under `data-no-edit` are excluded. Add `data-edit` to a custom text element to include it.
- **Saving:** each change saves to this browser's local storage under the deck id and comes back on reload. A saved change is applied only if the original sentence is unchanged, so a rebuilt deck never receives misplaced edits.
- **Taking it elsewhere:** `수정본 내려받기` downloads a self-contained copy with the fixes written in and the runtime state removed. Replace the original file with it to carry the fixes to another computer.
- **Undo:** `원래대로` (press twice) restores the original text and clears this deck's saved changes.

This is not a layout editor. Moving, resizing, adding, or deleting elements stays a build task. When the user asks for more editing (images, hidden scenes, teacher notes), use [presenter-tools.md](presenter-tools.md).

Tell the user in the handoff, in one or two lines: how to enter the mode, that fixes stay in that browser only, and that `수정본 내려받기` makes a portable copy.

## Runtime QA

In addition to [html-student-deck-qa.md](html-student-deck-qa.md):

1. Open the inlined file directly from disk and confirm it runs with no network.
2. Step through every scene forward and back; confirm the URL state and that each step reveals one change.
3. Before each answer step, confirm the answer is invisible and `aria-hidden`.
4. Enter edit mode, fix one word, reload, and confirm it persists; download the edited copy and confirm it opens, shows the fix, and contains no control bar, `contenteditable`, or `data-bm-` attributes.
5. Confirm navigation keys do nothing while typing in a field.
6. Check reduced motion and print preview.
