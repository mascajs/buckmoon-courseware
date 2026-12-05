# Content-led PPTX layout and production

Read for classroom PPTX creation, samplers, substantial redesigns, or production from an approved packet. For a narrow edit, preserve the user's layout and inspect the affected result.

## Content and design responsibilities

Use the shared lesson, voice, and script-outline workflows whether a lesson plan exists or not. With thin or missing material, propose prerequisite explanation, worked examples, student action, and understanding checks before visual production. Missing content is not permission to fill slides with slogans, decorative charts, or invented statistics. The instructor should be able to trim complete teaching support, not invent it.

PPTX and HTML share confirmed teaching content, not necessarily geometry. A PowerPoint deck must communicate in a settled static state. Motion may support teaching but must not rescue weak structure or unreadable evidence.

The design layer chooses hierarchy, composition, spacing, and reading order. The backend writes editable objects and validates the package. One reliable backend can implement many layout families; more exporters do not automatically improve design.

Use [visual-layout-motion-library.md](visual-layout-motion-library.md) for the shared content-relationship routing, project system, layout candidates, and structural-variety check. A reference HTML/PPT deck is optional. If none exists, propose compositions from the confirmed lesson instead of asking the user to supply a sample or treating the output as inherently plain.

## Reference selection and backend

- [siril9/presentation-skill](https://github.com/siril9/presentation-skill), MIT: content-led source, distinct composition grammars, bounded structural variants, evidence retention, and visual review. Read its `SKILL.md` and `references/composition_grammar_catalog.md` before using its design routing. Business role names are not classroom content.
- [MiniMax-AI/pptx-generator](https://github.com/MiniMax-AI/skills/tree/main/skills/pptx-generator), MIT: page/content-subtype selection, typography and spacing, template-editing mechanics. Read its `SKILL.md` and relevant references before use. Its page badges, mandatory decorative visuals, Chinese/English fonts, small body sizes, fixed dimensions, and ban on motion are not BuckMoon requirements.

External skills are optional, not bundled dependencies. Discover local copies without hardcoding machine paths. If absent, use this self-contained contract. Do not silently install software, change models, execute downloaded scripts, or switch backend. Check license and environment requirements before adopting assets/code. See [pptx-skill-sources.md](pptx-skill-sources.md).

In Codex, use the available Presentations skill's supported authoring runtime and finalizer. Borrow design decisions, not an incompatible renderer command. In other environments, record the backend and verify native text, charts, tables, notes, rendering, and requested motion before relying on it. Do not combine several exporters for the same output by default.

## Slide layout contract

Keep these fields in the existing outline or build source, not a redundant document:

```text
Scene / matching script section:
Student action and understanding:
Evidence shape: quantity, comparison dimensions, sequence, image, or text
Canonical wording and indispensable labels:
Composition family and reason / shared layout name (also the HTML `data-layout`):
Project layout name / placeholder roles / inheritance or capability limits:
Dominant element / reading order:
Regions and proportions / title allocation / whitespace:
Native editable objects / image assets:
Teacher notes / sources / content forbidden on canvas:
Advance states / static reading order:
Fit risks / verification requirements:
```

Specify actual text and evidence, not “insert explanation.” Calculate geometry from regions, content, and slide size. Convert units instead of pasting inch coordinates into a pixel-based API.

## Theme, master, layouts, and slides

Implement the shared project system as PowerPoint structure when the backend supports it:

- **Theme:** encode the selected color and font roles so theme-aware elements can update together. Visual similarity is not proof that a theme is encoded.
- **Slide master:** put truly common formatting and approved fixed elements here. Keep it light; a universal title bar, logo, page rail, or background decoration can obstruct other layouts. Formatting footers does not authorize displaying them.
- **Slide layouts:** define only the reusable content-role compositions the current outline needs. Give layouts meaningful names and typed placeholders for titles, text, pictures, tables/charts, or other supported content. Set actual regions, font roles, spacing, and room for realistic Korean content. Use blank/minimal layouts for justified one-off scenes.
- **Slides:** place varying lesson content and scene-specific evidence in editable objects. Do not bake changeable headings, labels, or data into the master. A comparison, graph, and activity may share theme rules without sharing geometry.
- **Speaker notes:** store teacher narration here when requested. Notes/handout masters format those outputs; neither they nor slide masters replace actual per-slide teacher notes. Student-only files omit teacher material.

Preserve a supplied template's requested size, theme, inheritance, placeholders, and useful layouts. Do not rebuild or discard them merely to enforce these suggestions. After master/layout edits, reapply or reset affected layouts when the application requires it, then verify the slide content was retained.

Before promising a reusable PPT template, verify that the selected runtime can export themes, native masters/layouts, and placeholder relationships. If it cannot, disclose the limit and propose using a supported template route or an editable deck without native inheritance. Obtain agreement when this changes the requested deliverable. Do not silently switch backend or call individually positioned text boxes a master-based template.

Check relevant layout instances with longer titles, body text, replacement images, and data. When available, test insertion of a new slide, layout application/reset, and theme changes in PowerPoint. Otherwise inspect encoded structure and disclose that native application behavior is untested. Do not generate a separate `.potx` or duplicate deck unless requested.

## Editability and Korean text fit

- Keep titles, explanations, labels, tasks, and response fields as editable text. Keep quantitative evidence as native charts/tables unless the user prefers an image.
- A full-slide screenshot is a fidelity-first exception. Explain loss of element-level editing; never call it fully editable.
- Put included teacher narration in actual speaker notes. A separate Markdown file is not embedded notes. A student-only deliverable omits teacher narration; keep the teaching source separately.
- Match template size/type when supplied. Otherwise verify suitable Korean fonts for rendering and classroom use. Do not import Chinese font rules into Korean decks.
- Allocate title height from actual lines. Fit copy to meaning, not a character quota. Classroom viewing distance matters more than generic minimum sizes.
- On fit failure, rebalance/enlarge the region, change family, split coherently, or move teacher-only detail to notes. Shorten redundant wording only; preserve evidence and qualifications. Shrinking essential text is the last resort.
- Recalculate spacing after changes. A one-box fix must not leave inconsistent alignment or another collision.

## Advance states and capability checks

For requested quizzes or progressive models, specify initial/intermediate/final states. The initial state must not reveal the answer. Verify what the selected runtime actually exports.

If animation/Morph cannot be generated and tested, propose duplicate-slide builds or a supported static sequence. Preserve object placement across states. Distinguish content scenes from physical slides and surface changes to an explicit total count. PDF rendering does not verify animation or click order.

Static layout tests intentionally omit animation. For motion work, honor the user's required motion-selection skill and map its teaching purpose to supported PPT effects, not HTML interactions.

## Verification and handoff

1. Check script/outline coverage, critical labels, values, sources, and caveats.
2. Run backend package, geometry, native-object, font, and import checks.
   If reusable master/layout behavior was promised, also inspect theme, master/layout links, and typed placeholders; package validity alone does not prove inheritance or reset behavior.
3. Render the exported file, not only the pre-export scene. Inspect every slide and the montage for repetition.
4. Inspect representative text, table cells, chart values, notes, and object order via package/importer. Test editing in PowerPoint when available; package inspection is not an application test.
5. Test requested advance states in slideshow mode. Disclose untested capabilities and font substitutions.
6. Repair build source, verify affected slides and deck-level consistency, and retain one canonical public PPTX. Downloads, candidates, previews, and receipts stay private; do not regenerate a deck merely to log feedback.

For substantial upgrades, test richer approved material and a reduced-input or different lesson type using the experience workflow's held-out rules. A five-slide sampler verifies only that sampler, not whole-course or every-subject capability.
