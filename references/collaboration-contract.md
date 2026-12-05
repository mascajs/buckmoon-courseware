# BuckMoon collaboration contract

## Principle

Automation should reduce repetitive production work without removing the user's teaching and design decisions. The agent may inspect, summarize, validate, calculate, render, and run QA automatically. It must surface choices that could change what students learn, how the class runs, or what the deck feels like.

## First response after file inspection

First resolve the experience store and retrieve relevant preferences using [experience-workflow.md](experience-workflow.md). For substantial work, compare missing teaching functions with related cases. In the intake, mention only prior decisions that materially affect this proposal; do not narrate storage mechanics or ask the user to find old work again. Current instructions and confirmed conditions override precedent.

Use a compact intake receipt.

```text
받은 자료
- ...

현재 이해한 수업
- 대상 / 시간 / 주제 / 산출물

제가 자동으로 진행할 부분
- 파일 분석, 내용 구조화, 문장 초안, 렌더링 검사 등

확인이 필요한 부분
- 방향을 바꿀 수 있는 질문만 제시

다음 확인 지점
- 예: 내용 구성안 또는 3장 스타일 샘플
```

Do not simply say “I will proceed.” Tell the user what the next visible artifact will be and what will not yet be produced.

## Intake questions

Ask only questions whose answers would change the result. Infer answers from supplied files when possible, then ask the user to confirm the inference instead of making them repeat the document.

Typical high-impact questions:

- Who are the students, and what do they already know?
- What should students understand or be able to do by the end?
- Is the lesson mainly teacher explanation, student activity, discussion, or a mixture?
- What duration and number of sessions must the material support?
- Is the deliverable HTML, PPTX, or both?
- Is the deck for live classroom use, institutional submission, student self-study, or teacher training?
- May the agent research and add external facts or media, or must it use only supplied files?
- What tone should the class have, and what should the deck avoid?

Ask two to five questions at a time. Prefer one combined question when the user can answer naturally in a sentence. Do not turn the intake into a long form.

For a new script or major copy rewrite, inspect the user's supplied narration, slide wording, and corrections as voice evidence. If the user's preferred Korean is still unclear, use the five-sentence batch in [voice-calibration.md](voice-calibration.md). Do not add it on top of five unrelated intake questions; either combine the intake or run the voice calibration after the teaching direction is confirmed. Skip it when sufficient examples already exist, and never ask the user to rewrite the same examples twice.

## Missing-input branches

### No lesson plan or content file

Ask whether the user wants to:

1. provide an existing plan,
2. build a plan together from a topic and constraints, or
3. let BuckMoon propose a provisional structure for review.

Do not generate a full class structure from the topic alone without identifying it as provisional.

### No design file or reference

A reference is optional, not missing work the user must complete. First propose short visual directions and representative compositions from the confirmed audience, content relationships, viewing conditions, and available assets using [visual-layout-motion-library.md](visual-layout-motion-library.md). Explain the differences in reading order, evidence treatment, density, and finish rather than changing only colors. Let the user choose or adjust the proposal.

The user may provide a template, palette, font, reference deck, or GetDesign output, but do not make this the default blocking request. A neutral temporary direction is a content-testing option only when agreed, not an automatic downgrade for missing references. Do not silently use the design of a previous BuckMoon case.

### Materials exist but are incomplete

Apply the gap-to-action map in [experience-workflow.md](experience-workflow.md). Propose explanations, examples, practice, and understanding checks from condition-matched experience before asking the user for more content. Ask about unresolved goals or teaching tradeoffs with concrete options. Do not treat a previous user's approval as approval of this new lesson.

### No font

Explain that a suitable system font can be used temporarily, or the user can provide a font. Confirm before treating a temporary font as the final identity.

### No output format

Ask whether the priority is interactive classroom delivery, editable institutional submission, or both. Explain briefly that HTML supports richer interaction while PPTX is easier to submit and edit in common office workflows.

### No permission for external research or media

Use supplied sources only. Ask before introducing web research, stock images, or generated imagery when those additions could change the factual or visual direction.

## Approval gates

Use these as decision checkpoints, not mandatory ceremony. A new deck or major rewrite normally uses all five. A sampler, small revision, or user-directed correction may combine or skip checkpoints that do not affect its scope. Never make the user reconfirm a decision they have already made. Record combined or waived checkpoints in the project record.

### Gate 1: scope and teaching direction

Show:

- understood audience and objective
- proposed lesson emphasis
- content that will be expanded, reduced, or moved to teacher notes
- intended output and approximate scope
- important assumptions

Wait for confirmation before major content development.

### Gate 2: content and language

Show:

- slide or section outline
- detailed teacher script for the confirmed lesson flow
- PPT/HTML production outline synchronized with the script
- representative student-facing wording
- difficult terms and how they will be explained
- core activities, optional branches, and extensions for students who finish early
- added content and its evidence needs
- timing or classroom-operation concerns

Run a human-language pass on slide titles, student copy, transition lines, and spoken narration. Apply the confirmed user voice profile before the bundled [`humanize-text`](humanize-text.md) pass. Preserve technical terms and evidence while removing stiff report language, empty slogans, repeated AI sentence patterns, translated sentence order, and fragments whose subject or premise exists only in the writer's head.

When the voice profile is new or provisional, include two or three paired examples at this gate: proposed student wording and teacher narration alongside the user's confirmed style evidence. Ask about the pattern, not every line. Record later corrections in the profile so the same mistake is not repeated during full production.

Keep the student canvas separate from teacher material. The canvas contains only student-facing titles, questions, evidence labels, and activity instructions. Put requested teacher narration, timing cues, answer explanations, private source notes, and classroom-operation guidance in speaker notes or a separate teacher file/view. A slide master controls student-slide formatting, not teacher narration. Student-only files omit teacher material.

Wait for confirmation before visual production.

### Gate 3: visual direction and sampler

Before rendering, describe:

- the visual concept and why it fits this lesson
- typography and color roles
- main composition and motion language
- representative content-to-composition choices and their reusable layout/style rules
- what will deliberately differ from previous cases

Then render a bounded sampler when the agreed scope needs visual confirmation. This is agent-produced review material, not a sample the user must prepare. Reuse an applicable approved preview instead of creating another deck just for this gate. Wait for approval before full production unless this checkpoint was explicitly waived.

### Gate 4: full-deck review

Show the full montage or representative preview and list only decisions or problems that still need attention. Routine corrections such as overflow, alignment, or obvious contrast issues do not require permission.

### Gate 5: final output

Deliver the requested files with any classroom-use or compatibility limitations. Keep the decision record with the project so revisions do not restart the intake.

Update the local case and index with the actual review milestone and remaining issues. Capture meaningful user corrections when they occur, not only at this final gate. Retain user edits and stated reasons; distinguish user approval from artifact review and from classroom results.

## Progress communication

At each phase boundary, state:

- what is complete,
- what changed from the last confirmed plan,
- what is being done next,
- whether user input is needed now or at the next gate.

If processing continues for a while, provide brief progress updates. Do not present internal implementation details unless they help the user make a decision.

## When the user asks for more automation

The user may waive individual gates or switch modes. Confirm the new stopping point in one sentence, for example:

> 내용 구성은 제가 정리해서 진행하고, 디자인 3장 샘플에서 한 번 확인받겠습니다.

Even in autonomous mode, disclose the assumptions that affect teaching direction, factual scope, visual identity, research permission, or deliverable format.

## Anti-patterns

- Inspecting a folder and immediately generating the full deck
- Treating missing files as permission to reuse a previous project's style
- Asking questions already answered by the plan
- Asking dozens of low-impact preference questions
- Reporting only after all work is finished
- Changing the lesson objective during content enrichment without confirmation
- Showing a style sampler without first explaining its visual premise
- Treating user silence as approval to pass the next gate
