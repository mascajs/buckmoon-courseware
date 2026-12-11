# BuckMoon Courseware

[한국어](#한국어) · [English](#english)

Version: **v1.1** · [변경 이력 / Changelog](CHANGELOG.md) · [v1.1](https://github.com/mascajs/buckmoon-courseware/tree/v1.1)

## 한국어

BuckMoon Courseware는 수업계획서, 내용 메모, 디자인 참고자료, 기존 교안을 바탕으로 다음 자료를 함께 설계하고 제작하는 Codex 스킬입니다.

- 교강사가 그대로 활용할 수 있는 상세 수업 스크립트
- 학생에게 보여줄 PowerPoint 또는 인터랙티브 HTML 교안
- 수업 흐름과 연결되는 학생 활동지

정해진 디자인을 반복하는 PPT 템플릿이 아니라, 수업의 목적과 대상에 맞춰 콘텐츠·레이아웃·시각 요소·애니메이션·활동지를 조율하는 오케스트레이션 스킬입니다. 같은 작업 흐름을 사용하더라도 프로젝트마다 서로 다른 시각 체계를 만들 수 있습니다.

### v1.1에서 달라진 점

- 참고 디자인이 없어도 수업 내용과 대상에 맞는 방향·배치안을 먼저 제안합니다.
- 비교·순서·관계·부분과 전체·근거·활동에 따른 배치 선택 기준을 PPT와 HTML이 함께 사용합니다.
- PPT의 테마·슬라이드 마스터·레이아웃·자리표시자와 HTML의 공통 스타일·장면별 구성을 구분해 설계합니다.
- PPT 제작 지침을 보강했습니다. 편집 가능한 요소, 한국어 글자 맞춤, 노트 분리, 단계별 공개와 실제 마스터 지원 여부를 확인합니다.
- 긴 제목이나 이미지·데이터 교체 후에도 읽기 쉬운지 검수하도록 했습니다. 같은 배치를 색이나 모션만 바꿔 반복하는 것을 새 구성으로 보지 않습니다.
- 외부 PPT 스킬과 정통 제작 가이드의 활용 범위·라이선스 주의점을 기록했습니다. 외부 실행 도구와 템플릿은 포함하지 않습니다.

자세한 변경 내용과 적용 범위는 [변경 이력](CHANGELOG.md#v11--2026-10-04)에 있습니다. 기존 말투 보정·상세 스크립트·활동지·로컬 경험 기록 기능은 유지합니다.

### 주요 기능

- 수업계획서의 문장을 그대로 옮기지 않고 학습 목표와 수업 흐름을 해석합니다.
- 새 작업에서 로컬 경험 기록을 조회하고, 조건이 맞는 보완 방법과 사용자 선호를 반영합니다. 피드백과 검토 결과도 다음 작업에 사용할 수 있게 갱신합니다.
- 학생용 화면, 교강사용 설명, 제작용 메타데이터를 분리합니다.
- 사용자가 직접 고친 문장을 바탕으로 프로젝트 말투를 먼저 맞추고, 교강사 스크립트와 학생용 문장을 서로 다른 기준으로 작성합니다.
- 슬라이드 목차와 상세 수업 스크립트를 서로 연결해 작성합니다.
- 확정된 수업 흐름을 바탕으로 학생 활동지를 만듭니다.
- 제공된 글꼴, 색상표, 템플릿, 디자인 참고자료를 프로젝트에 맞게 적용합니다.
- 설명, 비교, 활동, 질문 등 장면의 목적에 맞춰 레이아웃과 모션을 선택합니다.
- 슬라이드 렌더링, 인터랙션, 단계별 공개, 정적 화면 대체 상태를 확인합니다.
- 작업 중간 파일은 분리하고 최종 결과물은 형식별로 하나만 남깁니다.
- HTML 교안은 공통 실행 파일(`assets/html-deck/`) 위에 만듭니다. 장면 전환, 단계별 공개, 애니메이션 속성, PPT와 같은 이름의 레이아웃 골격이 들어 있고, **오타 정도를 바로 고치는 수정 모드가 기본으로 포함**됩니다.
- 강의 소개·모집 안내 같은 웹사이트는 Hallmark 템플릿으로 만들고 Unslop으로 다듬습니다. 두 스킬이 설치되어 있으면 Codex와 Claude Code 모두에서 사용합니다.

### 스킬 구성

```text
buckmoon-courseware/
├── SKILL.md
├── assets/html-deck/
│   ├── deck-runtime.css
│   ├── deck-runtime.js
│   └── packs/               code-follow · ai-chat · lab-note · proof-mark · map-tour · film-layer (PACK.md · pack.css · [pack.js] · sample.html)
├── scripts/
│   ├── experience.mjs
│   └── inline-deck.mjs
└── references/
    ├── collaboration-contract.md
    ├── experience-workflow.md
    ├── voice-calibration.md
    ├── humanize-text.md
    ├── script-outline-workflow.md
    ├── worksheet-workflow.md
    ├── visual-layout-motion-library.md
    ├── pptx-layout-production.md
    ├── pptx-skill-sources.md
    ├── html-deck-runtime.md
    ├── html-student-deck-qa.md
    ├── presenter-tools.md
    └── website-hallmark-unslop.md
```

`SKILL.md`에는 전체 작업 흐름이 들어 있습니다. 세부 작업이 필요할 때만 `references/` 안의 해당 문서를 불러와 사용합니다.

### 설치

이 저장소를 Codex 스킬 폴더에 복제하거나 내려받아 다음 위치에 `SKILL.md`가 놓이도록 합니다.

```text
~/.codex/skills/buckmoon-courseware/SKILL.md
```

Windows의 기본 위치는 보통 다음과 같습니다.

```text
%USERPROFILE%\.codex\skills\buckmoon-courseware\SKILL.md
```

스킬 목록에 바로 나타나지 않으면 Codex를 다시 시작하거나 새로고침합니다. Codex는 `~/.agents/skills/`도 읽으므로 그 위치에 두어도 됩니다.

Claude Code에서는 같은 폴더를 `~/.claude/skills/buckmoon-courseware/`에 두거나 링크합니다.

웹사이트 제작까지 쓰려면 다음 두 스킬을 함께 설치합니다.

| | Codex | Claude Code |
|---|---|---|
| Hallmark | `npx skills add nutlope/hallmark -g --agent codex` | `/plugin marketplace add nutlope/hallmark` → `/plugin install hallmark@hallmark` |
| Unslop | `$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop` | `claude plugin install unslop --marketplace heydamir/unslop` |

### 사용 방법

Codex에게 BuckMoon Courseware 스킬을 사용해 달라고 요청하면서 준비된 자료를 함께 제공합니다.

- 수업계획서 또는 내용 메모
- 수업 대상, 수업 시간, 학습 목표
- 디자인 Markdown, 참고 교안, 색상표, 글꼴, 기관 브랜딩 자료 — 있는 경우 제공하며 필수는 아닙니다.
- 필요한 결과 형식: HTML, PPTX, 활동지, 웹사이트 또는 여러 형식의 조합
- 수정하려는 기존 교안이나 활동지

기본 작업 방식은 협업형입니다. 먼저 제공된 자료를 확인하고, 결과를 실제로 바꿀 수 있는 질문만 사용자에게 묻습니다. 내용과 디자인 방향을 적절한 시점에 확인한 뒤 제작과 검수를 진행합니다.

### 경험 기록 사용

경험은 스킬 실행 중 파일을 읽고 갱신하는 방식으로 유지됩니다. 별도의 백그라운드 학습 기능은 아닙니다. 입력 자료가 빈약하면 관련 사례에서 부족한 설명·예시·활동을 보완한 판단을 찾고, 이번 수업의 조건에 맞춰 적용합니다. 승인된 제안, 결과물 검토, 실제 수업 검증은 구분해서 기록합니다.

저장소 위치는 현재 사용자가 지정한 경로, 프로젝트의 `.buckmoon/experience.local.json`, 스킬 폴더의 `experience.local.json`, 사용자 홈의 `.buckmoon/experience` 순서로 확인합니다. 설정 예시는 다음과 같습니다.

```json
{"schema_version": 1, "store_path": "../../experience"}
```

상대경로는 설정 파일이 있는 폴더를 기준으로 해석합니다. 스킬 폴더에 두는 로컬 설정은 Git에서 제외됩니다. 사용자 경험 저장소는 스킬 폴더 밖에 두고, 다른 강사의 작업에는 해당 강사의 별도 저장소를 사용합니다. 개인 기록은 GitHub에 자동으로 올라가지 않으며 다른 컴퓨터로 옮길 때는 따로 복사하고 경로를 연결해야 합니다.

Node가 있으면 `scripts/experience.mjs`로 저장소 조회와 조건별 검색을 할 수 있습니다. 없으면 스킬이 일반 파일 읽기로 같은 기록을 확인합니다. 자세한 절차는 `references/experience-workflow.md`에 있습니다.

### 디자인 원칙

BuckMoon은 모든 프로젝트에 같은 시각적 특징을 반복하지 않습니다. 디자인 참고자료를 분위기, 마감 방식, 정보 밀도, 시각 문법, 레이아웃 유형, 모션으로 나누어 살펴보고 수업에 맞는 조합을 선택합니다. 하나의 교안 안에서는 일관성을 유지하되, 다른 프로젝트에는 그 내용과 대상에 어울리는 새로운 구성을 사용합니다.

참고 디자인이나 샘플은 필수가 아닙니다. 수업 내용의 비교·순서·관계 등을 보고 배치안을 먼저 제안합니다. `references/visual-layout-motion-library.md`의 공통 기준을 PPTX에서는 테마·마스터·레이아웃으로, HTML에서는 공통 스타일·장면별 구성으로 구현합니다. 교사 설명은 화면 서식과 분리하며, 실제 내용이 들어갔을 때의 가독성과 수정 가능성도 확인합니다.

PPTX 제작은 HTML의 축소 출력으로 다루지 않습니다. `references/pptx-layout-production.md`에서 내용별 레이아웃 선택, 편집 가능한 요소, 한국어 글자 맞춤, 노트 분리와 검수 기준을 다룹니다. 외부 스킬의 제작 도구를 무조건 실행하는 대신 필요한 설계 원칙을 적용합니다. 참고 스킬과 라이선스 판단은 `references/pptx-skill-sources.md`에 있습니다.

### 필요 환경

- 로컬 스킬을 지원하는 Codex 또는 Claude Code
- PPTX 제작 시 Codex의 프레젠테이션 제작 기능 또는 Claude Code의 `pptx` 스킬
- HTML 교안 확인용 브라우저. 단일 파일로 합칠 때 Node 18 이상
- 웹사이트 제작 시 Hallmark와 Unslop. 렌더 검사에는 Node 18 이상, `puppeteer-core`, Chrome
- 한국어 문장 점검(`humanize-text`)은 `references/humanize-text.md`에 포함되어 있어 별도 설치가 필요 없습니다.

외부 글꼴, 이미지, 템플릿, 생성형 미디어에는 각 자료의 라이선스와 사용 조건이 별도로 적용됩니다.

---

## English

BuckMoon Courseware is a Codex skill for turning lesson plans, content notes, design references, and existing classroom materials into detailed teaching scripts, coherent PowerPoint or HTML lesson decks, and activity worksheets.

It is an orchestration skill rather than a fixed slide theme. The same workflow can produce PowerPoint or interactive HTML while allowing each project to use a different visual system.

### What's new in v1.1

- Proposes visual directions and compositions from the lesson even without a design sample.
- Shares content-led layout choices across PPTX and HTML, including comparisons, sequences, relationships, evidence, and activities.
- Separates PPT themes/masters/layouts/placeholders from HTML shared styles/scene patterns.
- Adds a dedicated PPT production contract for native editability, Korean text fit, notes, disclosure states, and supported master behavior.
- Checks realistic replacement content and structural variety rather than counting color or motion changes as new layouts.
- Records external skill and traditional guide selection with licensing boundaries; their runtimes and templates are not bundled.

See [the changelog](CHANGELOG.md#v11--2026-10-04) for scope and limitations. Existing voice calibration, detailed scripts, worksheets, and local experience workflows are retained.

### What it helps with

- interprets a lesson plan instead of copying it directly onto slides;
- retrieves local experience by teaching conditions and content gaps, applies relevant user preferences, and retains evidence-backed corrections for later tasks;
- separates student-facing content, speaker notes, and production metadata;
- learns a project-specific voice from the user's own rewrites and applies separate conventions to teacher narration and student-facing copy;
- prepares a detailed teaching script and synchronized deck outline;
- creates activity worksheets from the confirmed classroom flow;
- adapts supplied fonts, palettes, templates, and design references;
- selects layouts and motion according to the teaching purpose;
- checks rendered slides, interactions, reveal states, and static fallbacks;
- keeps public deliverables free of numbered candidate versions;
- builds HTML decks on a shared runtime (`assets/html-deck/`) with scene navigation, staged reveals, motion attributes, layout skeletons named like the PPTX layouts, and a **built-in typo-edit mode**;
- routes websites (course introductions, enrollment or event pages) to a Hallmark template and an Unslop polish pass, in Codex or Claude Code.

### Skill structure

```text
buckmoon-courseware/
├── SKILL.md
├── assets/html-deck/
│   ├── deck-runtime.css
│   ├── deck-runtime.js
│   └── packs/               code-follow · ai-chat · lab-note · proof-mark · map-tour · film-layer (PACK.md · pack.css · [pack.js] · sample.html)
├── scripts/
│   ├── experience.mjs
│   └── inline-deck.mjs
└── references/
    ├── collaboration-contract.md
    ├── experience-workflow.md
    ├── voice-calibration.md
    ├── humanize-text.md
    ├── script-outline-workflow.md
    ├── worksheet-workflow.md
    ├── visual-layout-motion-library.md
    ├── pptx-layout-production.md
    ├── pptx-skill-sources.md
    ├── html-deck-runtime.md
    ├── html-student-deck-qa.md
    ├── presenter-tools.md
    └── website-hallmark-unslop.md
```

`SKILL.md` contains the shared workflow and routes to the relevant reference only when that part of the task is needed.

### Installation

Place this repository in your Codex skills directory so that `SKILL.md` is located at:

```text
~/.codex/skills/buckmoon-courseware/SKILL.md
```

On Windows, the default location is usually:

```text
%USERPROFILE%\.codex\skills\buckmoon-courseware\SKILL.md
```

Restart or refresh Codex after installation if the skill does not appear immediately. Codex also reads `~/.agents/skills/`.

For Claude Code, place or link the same folder at `~/.claude/skills/buckmoon-courseware/`.

For websites, also install Hallmark (`npx skills add nutlope/hallmark -g --agent codex`, or the `nutlope/hallmark` plugin in Claude Code) and Unslop (`$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop`, or `claude plugin install unslop --marketplace heydamir/unslop`).

### Typical use

Ask Codex to use BuckMoon Courseware and provide any materials already available, such as:

- lesson plan or content notes;
- audience, class duration, and learning objective;
- optional design Markdown, reference deck, palette, font, or brand material;
- required output format: HTML, PPTX, worksheet, website, or a combination;
- an existing deck or worksheet that should be revised.

The default workflow is collaborative. It inspects the inputs, asks only questions that would materially change the result, confirms the content and visual direction at an appropriate checkpoint, and then builds and verifies the requested artifacts.

### Local experience

Experience persists as local files read and updated during skill execution; no background learning service is implied. The skill retrieves applicable teaching decisions for thin inputs and distinguishes proposed, user-approved, artifact-reviewed, and classroom-validated outcomes.

Store discovery checks an explicitly supplied path, the project's `.buckmoon/experience.local.json`, the skill's ignored `experience.local.json`, then `<user-home>/.buckmoon/experience`. Configuration is `{"schema_version":1,"store_path":"../../experience"}`; relative paths are resolved from the configuration directory. Keep the store outside the skill package and use separate stores for different instructors. Private experience is not automatically published or synced; migrate it separately and reconnect its path on another machine.

The optional dependency-free Node helper `scripts/experience.mjs` resolves and searches the index. Normal file tools can perform the same lookup without Node. See `references/experience-workflow.md` for the full workflow.

### Design principle

BuckMoon does not reuse a permanent visual signature. The design reference separates tone, finish, density, visual grammar, layout family, and motion so each lesson can choose an appropriate combination while remaining consistent inside one project.

Design samples are optional. BuckMoon proposes compositions from the lesson's comparisons, sequences, relationships, and student tasks. Shared rules in `references/visual-layout-motion-library.md` map to themes/masters/layouts in PPTX and shared styles/scene patterns in HTML. Teacher support stays separate; realistic content fit and promised template/edit behavior require verification.

### Requirements

PPTX is a first-class lesson deck, not a reduced HTML export. `references/pptx-layout-production.md` covers content-led composition, editable objects, Korean text fit, notes, advance states, and verification. External skills are optional references, not bundled runtimes; user templates and teaching conditions take precedence. See `references/pptx-skill-sources.md` for source roles and licensing boundaries.

- Codex or Claude Code with support for local skills;
- the Codex presentation skill or the Claude Code `pptx` skill when producing PPTX;
- a browser to check HTML decks, and Node 18+ to inline them into one file;
- Hallmark and Unslop for websites; their render checks need Node 18+, `puppeteer-core`, and Chrome;
- The `humanize-text` language pass is bundled in `references/humanize-text.md`; no separate install is needed.

External fonts, images, templates, and generated media remain subject to their own licenses and usage permissions.

## License

MIT
