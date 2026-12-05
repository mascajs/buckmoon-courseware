# Websites: Hallmark template, Unslop polish

Use this route when the deliverable is a website rather than a lesson deck: a course or lecture introduction page, an enrollment or event page, a class portfolio or showcase, a program landing page. A lesson shown scene by scene in class is an HTML deck; use [html-deck-runtime.md](html-deck-runtime.md) for that.

BuckMoon does not design websites itself. It prepares the content, hands the build to Hallmark (pick a theme, build), then hands the result to Unslop (polish), and checks Korean text and facts at the end. Beginners choose from pictured themes instead of describing a design.

## Tools and where they live

Neither skill is bundled with BuckMoon. Check that they are installed before starting; if not, show the install commands and ask before installing anything.

| | Codex (GPT) | Claude Code |
|---|---|---|
| Hallmark install | `npx skills add nutlope/hallmark -g --agent codex` → `~/.agents/skills/hallmark` | `/plugin marketplace add nutlope/hallmark`, then `/plugin install hallmark@hallmark` |
| Hallmark call | `$hallmark <prompt>` | `/hallmark <prompt>` (plugin: `/hallmark:hallmark`) |
| Unslop install | `$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop`, or copy `skills/unslop` to `~/.agents/skills/unslop` | `claude plugin install unslop --marketplace heydamir/unslop` |
| Unslop call | `$unslop` | `/unslop` |
| Render checks | Node 18+, `puppeteer-core`, Chrome; without them only static checks run | same |

Codex differences to expect: questions are asked once in plain chat; Hallmark's fresh-context review runs in the same thread; network is off by default, so Hallmark's image generation needs an explicit request and approval. Do not edit the user's Codex config or sandbox settings to work around a block; name the block and take the fallback.

Licenses: Hallmark is MIT; Unslop is CC BY 4.0 and its credit must stay with any copy or adaptation of its text. Use the installed skills; do not copy their files into BuckMoon.

## Flow

### 1. Content first (BuckMoon)

Collect what Hallmark's single intake asks for, from the files you already have, so the user is not asked twice:

- **Material:** real photos, screenshots, numbers, dates, places, quotes with names, logos the user may use. Hallmark never invents a number, quote, or logo, and neither does BuckMoon.
- **Audience** and the **one action** the page should drive (apply, register, contact, view the work).
- **Tone:** one clear word (editorial, soft, playful, technical, austere …), or let Hallmark infer it.
- Korean page copy drafted from the confirmed facts and passed through [humanize-text.md](humanize-text.md). Hallmark keeps copy short (about 80 words per screen, a hero headline of seven words or fewer); write to that size instead of cutting later.

### 2. Template (Hallmark)

Call Hallmark with the prepared content. Let it deal three themes, and show the user the three theme pictures with one line each so they can pick. For a beginner this choice is the design step; do not replace it with a long design interview. If the user has a brand, design file, or `DESIGN.md`, Hallmark uses that instead of dealing.

Hallmark's own rules (its Floor, gates, stamp, and `sloplint`) apply in full. Do not override them with BuckMoon deck rules; deck-only rules such as scene centering and the reveal contract do not apply to websites.

**Korean fit is BuckMoon's job.** Hallmark themes use Latin fonts. After the scaffold is written, override the theme's font tokens with a Korean family and set Korean text rules, following Unslop's `references/cjk.md`:

- `<html lang="ko">`; a family drawn for Hangul with real weights (Pretendard, Noto Sans KR, IBM Plex Sans KR) in the theme's body and display tokens, keeping the theme's Latin face first only if it is a display face for Latin words;
- headings 600–700, body line height 1.5–1.7, no italic for Korean text;
- `word-break: keep-all` with `overflow-wrap: anywhere`, `text-wrap: balance` on short headings;
- confirm the web font actually loads.

### 3. Polish (Unslop)

Run Unslop on the built page in **polish mode** (light slop): keep Hallmark's theme, palette, type, layout, and visual; fix only what its audit finds. Read Unslop's `cjk.md` first. If Unslop's audit calls for a full redesign of a page Hallmark just built, report that to the user instead of discarding the chosen theme.

Unslop's copy pass is written for English. For Korean copy, [humanize-text.md](humanize-text.md) and the user's confirmed wording win.

### 4. Check and deliver

- Run Hallmark's `sloplint --render` once more after Unslop's edits and fix any new failure.
- Look at the rendered page at 1280×800 and on a phone width; read every Korean line in place.
- Every number, date, quote, and logo traces to the user's material.
- Deliver one canonical page (or the framework project) and list each image slot with its size and what belongs there, as Hallmark's handoff does.

## When the skills are missing

If the user declines installation or it is blocked, say what will be missing (the theme catalog, `sloplint`, the polish pass) and build a plain page with the project's own tokens, the Korean rules above, and [humanize-text.md](humanize-text.md). Do not describe that page as a Hallmark or Unslop result.
