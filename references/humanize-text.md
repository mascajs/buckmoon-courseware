# humanize-text: bundled language pass

BuckMoon ships this pass inside the skill so it works the same way in Codex and Claude Code without a separately installed skill. When another document says "run `humanize-text`", it means this file.

This pass finds and removes AI-like patterns in courseware copy. It does not decide how this user writes. The project voice profile from [voice-calibration.md](voice-calibration.md) and the user's confirmed rewrites outrank every rule here. A rule below is a risk check, not a ban: a confirmed user example can override it.

## When to run

- After the lesson facts and the voice profile are stable. Running it on a draft whose content will still change wastes the pass.
- Again on the rendered student copy, line by line in its visual context.
- On teacher narration, speaker notes, worksheets, and planning documents shown to the user, not only on slides.

If the environment offers a dedicated de-AI or personal-voice skill and the user has asked to use it, run that first. This pass remains the final check, because it carries the courseware-specific rules.

## Do not change

Facts, names, dates, numbers, formulas, units, technical terms, direct quotations, approved terminology, and wording the user wrote or confirmed. If a flagged phrase is inside one of these, report it instead of editing it.

## Procedure

1. **Diagnose before editing.** List each exact span, the rule ID it triggers, and the surface (title / student copy / narration / worksheet).
2. **Edit only the diagnosed span.** Do not rewrite the surrounding paragraph to make the fix feel smoother.
3. **Check against the voice profile.** Reject any edit that moves a line away from the user's confirmed sentence order, register, or vocabulary.
4. **Reread in context.** Student copy without the teacher script; narration aloud; worksheet instructions as a student would follow them.
5. **Report briefly.** Number of spans fixed per rule, spans left on purpose and why. Do not paste a full before/after of unchanged text.

## C — Common structural patterns

These appear in any language. Look at the whole scene or section, not single sentences.

| ID | Pattern | Fix direction |
|---|---|---|
| C1 | Every scene or section follows the same shape (question → answer → summary) | Let the teaching purpose decide the shape; vary it across the deck |
| C2 | Every section ends the same way: a summary, a resolution, an uplifting line | End when the content ends. Cut closing lines that add no teaching value |
| C3 | Reflexive groups of three (three adjectives, three bullets, three-part slogans) | Keep the real number of items. Two or four is fine |
| C4 | Inflated significance: "중요한 전환점", "새로운 가능성을 연다" | State what actually happens or what students do |
| C5 | Vague attribution: "많은 전문가들은", "연구에 따르면" with no source | Name the source or drop the claim |
| C6 | Negative parallelism: "단순한 A가 아니라 B" | Say B directly |
| C7 | Uniform sentence length and rhythm across a paragraph | Mix lengths as the user's examples do |
| C8 | Abstract nouns standing in for an actor and action (`가능성`, `효율성`, `확산성`) | Use the actor and a verb |
| C9 | Decoration: em dash chains, colons in every line, emoji, scattered bold | Remove unless the deck system uses it on purpose |
| C10 | Announcing a point instead of making it: "여기서 중요한 점이 있습니다" | Say the point |

## K — Korean rules

| ID | Pattern | Example to flag | Fix direction |
|---|---|---|---|
| K1 | Meta openers that announce the topic | `~에 대해 알아보겠습니다`, `~를 살펴보겠습니다`, `이번 시간에는 ~를 다룹니다` | Start with the content itself |
| K2 | Summary connectives at sentence start | `결론적으로`, `요약하면`, `정리하면`, `핵심은`, `궁극적으로` | Delete, or keep only where an actual summary follows |
| K3 | List preambles | `다음과 같습니다`, `아래와 같은 특징이 있습니다` | Name what the list is in plain words, or show the list without a preamble |
| K4 | Translationese | `~에 있어서`, `~를 통해`(overused), `~하는 것이 중요합니다`, `~라고 할 수 있습니다`, `되어지다`, `~함으로써`, `가지고 있다`(for "has") | Use the Korean verb directly: `~에서`, `~로`, `~해야 합니다`, `~입니다` |
| K5 | Inanimate subject + causative verb | `이 도구는 우리가 ~하는 것을 가능하게 합니다` | Make the person the subject: `이 도구로 ~할 수 있습니다` |
| K6 | Noun stacking | `데이터의 이해와 활용의 중요성` | Unpack into a clause with a verb |
| K7 | English rhetorical order: long modifier first, actual subject or claim last | `학생들이 직접 데이터를 모으고 비교하며 발견하게 되는 것이 오늘의 목표` | Put the subject or task first, then split the sentence |
| K8 | Missing subject or premise on a standalone line | A slide line that only makes sense after the teacher speaks | Add the subject or the premise visible on the slide |
| K9 | Register mixing in one sentence | Report-style noun ending followed by a casual `~죠` | Pick one register for the surface first |
| K10 | Same ending three times in a row | `~습니다. ~습니다. ~습니다.` | Vary per the voice profile; narration mixes `~입니다`, `~요`, `~죠/~까요/~봅시다` |
| K11 | Empty empathy and hype | `궁금하셨죠?`, `걱정하지 마세요`, `놀랍게도`, `정말 중요한` | Delete or replace with the concrete reason |
| K12 | Filler softeners | Repeated `~인데요`, `~거든요`, `한번 ~해 보세요` on every line | Keep only where the user's examples use them |

## P — Courseware packaging phrases

These make a deck read as AI-generated even when each sentence is grammatical. Do not write them on any surface, including outlines and plans shown to the user.

- Outcome packaging: `오늘 손에 남는 것`, `오늘 가져가는 3가지`, `이틀 뒤 손에 남는 ○○`.
- Turn announcements: `이제 ○○할 차례`, `자, 그럼 시작해 볼까요?` as a slide line.
- Emphasis slogans: `핵심은 바로 ○○`, `딱 하나만`, `딱 한 번만`.
- Personified material: `데이터가 말해 주는 ○○`, `질문을 던지는 자료`.
- Example verbs: do not say an example is `꺼낸다`; say it is `제안한다` or `보여 준다`.
- When a deliverable must be named, use a plain label: `결과물: …`.

## S — Surface rules

**Slide titles.** A short noun phrase of the core words, roughly two to six eojeol. No sentence, claim, slogan, question, or emotional modifier. `수업 결과물`, `데이터 변화`, `실습: HTML 교안 만들기` pass; `이틀 뒤, 손에 남는 세 가지` and `이제 직접 만들어 볼 차례` fail.

**Student copy.** Understandable when the teacher pauses. Name the actual subject and action instead of `무언가`, `여러 가지`, `변화`, `요소`. Explain a required technical term in ordinary Korean at first use. No bottom-of-slide takeaway line or `정리하면…` sentence unless the user asked for it on that slide.

**Teacher narration.** Spoken Korean, not a report read aloud. Each sentence can be said in one breath. Transitions name the actual next content instead of `다음으로 넘어가 볼까요?`. See the teacher voice section of [script-outline-workflow.md](script-outline-workflow.md).

**Worksheets.** One action per instruction line. The verb says what the student writes, marks, or compares.

## Acceptance

The pass is done when:

- every flagged span is fixed, or kept with a stated reason;
- no P pattern and no S violation remains in the rendered output;
- facts, numbers, terms, and confirmed user wording are unchanged;
- the user's confirmed examples still read as the closest match to the result.
