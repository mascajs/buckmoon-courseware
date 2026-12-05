# Student-facing HTML production and QA

Use this reference when BuckMoon produces an HTML deck for students to watch or operate in class. Build the deck on the shared runtime described in [html-deck-runtime.md](html-deck-runtime.md); this file covers design and QA.

## Shared design, HTML implementation

Apply [visual-layout-motion-library.md](visual-layout-motion-library.md) before coding. Select by student task and content relationship, not the number of elements. An existing HTML/PPT sample is optional: propose the project direction and suitable compositions from confirmed lesson conditions when it is missing.

- Encode approved font roles, semantic colors, spacing, safe margins, and stage sizing as shared CSS rules/variables.
- Implement the chosen compositions as named scene patterns with grid/flow regions. Share recurring content roles without forcing every scene into identical title/body coordinates or card grids. Keep scene content separate from reusable styling.
- Give a comparison aligned criteria; give a graph room for its actual labels and nearby questions; give an activity usable material and a response example. Do not substitute decorative widgets for teaching evidence.
- Establish readable settled states before motion. Use motion to reveal or transform the chosen composition, not to mask weak hierarchy. A motion-reduced view may preserve staged disclosure; it must not reveal a quiz's answer early.
- Keep teacher content out of shared wrappers, CSS pseudo-content, and hidden templates in student-only output. Player/edit controls are outside the lesson content regions, not a reason to style the lesson as an application dashboard.
- If both formats are requested, preserve teaching content, evidence, and disclosure order while adapting geometry and interaction to each format. Do not create an unrequested counterpart.

At the visual checkpoint, show the selected composition rules and their reasons; do not require the user to upload a design sample. For a substantial deck, inspect representative short/long titles, Korean wrapping, image crops, and evidence labels. If live editing is requested, test a realistic changed sentence as well as the initial text; a shared CSS class alone is not proof that edited content still fits.

## Student-only mode

If the user requests student-only output:

- render only titles, questions, evidence labels, explanations, and activity directions meant for students;
- omit teacher narration, tips, timing prompts, classroom-operation notes, private source notes, and teacher-only answer rationales; retain approved student-facing explanations and answers in their intended disclosure states;
- do not hide teacher material in a notes panel, shortcut, metadata drawer, DOM template, or off-screen region;
- if teacher notes are also requested, create a separate teacher file or presenter view and give students only the stripped file;
- keep navigation and interaction controls unobtrusive but discoverable;
- treat lesson time, scene numbers, page counts, progress rails, core/optional labels, presenter cues, and rehearsal markers as production metadata;
- place controls outside the configured lesson stage when possible. If they share the viewport, auto-hide them and keep them outside the content grid.

## Typo-edit mode (default)

Every HTML deck includes the runtime's typo-edit mode ([html-deck-runtime.md](html-deck-runtime.md#typo-edit-mode-always-included)). Do not remove it, even from a student-only file; it exposes only visible student text and adds no teacher content.

- Edit mode is off during normal presentation and starts only from the `수정` button or the `E` key.
- Only visible student-facing text is editable; unrevealed steps, SVG, and `data-no-edit` regions are not.
- Navigation shortcuts are suspended while typing.
- Changes persist in that browser only; `수정본 내려받기` exports a self-contained edited copy.
- Controls and the edit bar never print.

Editing beyond text (images, hiding scenes, notes) is optional and follows [presenter-tools.md](presenter-tools.md).

## Copy that can stand on its own

Every visible sentence must remain understandable when the teacher pauses.

- Name the actual subject and action instead of using placeholders such as `무언가`, `여러 가지`, `변화`, `요소`, or `패턴`.
- Keep necessary technical terms and explain each one in ordinary Korean on first use.
- Do not use a clever slogan where a direct explanation is needed.
- Shorten by removing repetition, not by removing the relationship students must understand.

Run [`humanize-text`](humanize-text.md) after the factual draft is stable. Diagnose the exact AI tell first. Preserve the user's directness, ordinary verbs, technical terms, facts, numbers, and quotations. After rendering, reread each line in its visual context and rewrite anything that becomes ambiguous without the teacher script.

## Stage and spatial safety

Choose the stage aspect ratio and reference dimensions from the requested display or source template. A fixed 16:9 stage is common, but its pixel dimensions are an implementation decision, not a BuckMoon rule. Record the configured stage size and scale all gap checks from it.

Reserve clear regions for the title, body copy, main visual, and controls. Scene labels exist only when they are student content. Deliberate full-bleed overlap is allowed when the approved design calls for it and contrast remains readable.

- Define a minimum title-to-visual gap appropriate to the configured stage and type scale. Use a larger gap for very large titles.
- Do not let text touch the edge of a chart, image, card, or color field. Near-touching is a layout failure.
- Fix collisions by moving or resizing the visual region, adjusting the composition, or rewriting copy. Shrink essential type only after those options fail.
- Keep essential content inside the stage and test responsive fit separately.

Use `getBoundingClientRect()` or an equivalent rendered-coordinate check for registered title, body, visual, navigation, and control regions. Check intersection and the declared minimum gaps; do not rely only on source CSS.

## Reveal and motion contract

Motion must reveal meaning or show a change.

- A question scene opens with the answer, name, or interpretation hidden.
- One advance produces one meaningful reveal or state change.
- Only the advance after the final reveal moves to the next scene.
- Back reverses the current reveal before moving to the previous scene.
- Verify keyboard and visible controls. Preserve the current scene and reveal in the URL when useful.
- Provide a stable final state and a non-animated reading path.
- Honor `prefers-reduced-motion` by default. If the user requests a presenter-controlled motion override, keep an accessible static fallback and make the control explicit.
- Test with motion enabled and reduced. Content, answers, and controls must remain available in both modes.

Do not treat CSS classes as proof that motion works. Capture the initial, informative middle, and final states; inspect computed opacity and geometry; and confirm that the screen actually changes as intended.

## Required QA evidence

Before delivery:

1. Render every scene at the configured stage size and at the target viewport.
2. Capture every reveal state for questions, comparisons, progressive diagrams, and answers.
3. Fail the build on overflow, intersection, or a gap smaller than the declared safety value between registered regions.
4. Confirm that visible copy contains no teacher tips, production metadata, or unexplained placeholders.
5. Confirm that no state before the answer step exposes the answer visually, semantically, or to assistive technology.
6. Produce a montage or equivalent overview for visual review.
7. Test navigation, back behavior, motion-reduced behavior, fullscreen or responsive fit, and static/print fallback when included.
8. Run the runtime checks in [html-deck-runtime.md](html-deck-runtime.md#runtime-qa), including one typo fix, reload, and edited-copy download.
