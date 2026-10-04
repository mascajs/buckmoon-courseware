# PPT skill selection notes

Inspected 2026-10-04. These are upstream capabilities and integration choices, not comparative scores. Recheck licenses/instructions before adopting future versions.

| Selected reference | Contribution | Boundary |
|---|---|---|
| [siril9/presentation-skill](https://github.com/siril9/presentation-skill) | content-led source, composition grammars, editable evidence, retention review | MIT; design routing is not blanket adoption of CLI/runtime/model policies |
| [MiniMax-AI/pptx-generator](https://github.com/MiniMax-AI/skills/tree/main/skills/pptx-generator) | page/content subtypes, spacing, typography, template editing | MIT; exclude mandatory badge/decorations, language defaults, universal static-only policy |
| Available Codex Presentations | native PPTX authoring and package/render checks | backend, not replacement for lesson/composition planning |

The BuckMoon contract is written for its own classroom workflow. No external renderer code, theme assets, coordinates, or complete skill is bundled. Downloaded inspection copies stay in an ignored private build folder. Other users can apply the self-contained contract without them.

## Not selected as the native PPTX backend

- [billLiao/PPT-Design-Skill](https://github.com/billLiao/PPT-Design-Skill): direct PPTX and advertised 32 layouts, but inspected `LICENSE.txt` restricts copying/derivatives/distribution outside its permitted service context. Do not incorporate these materials into MIT BuckMoon without separate permission.
- [Cook AI PPT](https://github.com/cookaihq/ppt-skill): primarily HTML, not a verified native PPTX route.
- [AgentBuff](https://github.com/nugrahalabib/AgentBuff-Presentation-Skills): HTML-first; default PPTX uses images, editable mode is visually approximate. Require a fidelity/editability choice for conversion.
- [Reveal.js](https://github.com/ryanbbrown/revealjs-skill): browser presentation/PDF, not native PPTX authoring.
- [Visual Explainer](https://github.com/ericblue/visual-explainer-skill): explanatory images, not the editable deck model.

A bibliography link is not an implemented path. Record instructions actually read, decisions applied/rejected, backend used, and checks performed. Installation alone is not evidence of quality.
