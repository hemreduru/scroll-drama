# Scroll Drama · Cinematic web design for AI coding agents

**Your div faded in. Call Cannes.**

Scroll Drama is a free, MIT-licensed [Agent Skill](https://agentskills.io/specification) for building **scroll-driven websites, 3D product reveals and kinetic typography**. It teaches a coding agent to plan the shot, write the interaction in your current stack and check the result on a phone.

[Try the live demo](https://hemreduru.github.io/scroll-drama/) · [Read the skill](skills/scroll-drama/SKILL.md) · [Download ZIP](https://github.com/hemreduru/scroll-drama/releases/latest/download/scroll-drama.zip) · [Türkçe](README.tr.md)

[![Scrubbing a sculpture of 84 red fins from a tilted ring into an open aperture and back](docs/reel.gif)](https://hemreduru.github.io/scroll-drama/)

## Install

Run this in your project and choose your agent.

```sh
npx skills add hemreduru/scroll-drama
```

Try this in Codex after installing.

> Use $scroll-drama on the existing product page. Make the rim of the camera lens line up with the aperture dial as I scroll. Keep the buy link visible. Show the final assembly without motion on request. Test the handoff in both directions.

The agent reads your project and works with its existing renderer. No animation library is required by the skill. Your checkout form has been spared a cinematic universe.

<details>
<summary>Codex and Claude Code plugin installation, or a manual copy</summary>

Choose **one** installation route. These are repository-hosted plugin marketplaces.

**Codex CLI**

```sh
codex plugin marketplace add hemreduru/scroll-drama
codex plugin add scroll-drama@scroll-drama
```

**Claude Code**

```text
/plugin marketplace add hemreduru/scroll-drama
/plugin install scroll-drama@scroll-drama
```

With the Claude plugin, invoke `/scroll-drama:scroll-drama`. With a direct skill installation, use `/scroll-drama` in Claude Code or `$scroll-drama` in Codex.

**Manual** · Copy [the entire skill directory](skills/scroll-drama) to the agent's skills directory. Keep the folder name `scroll-drama`. For a project, use `.agents/skills/scroll-drama/` in Codex or `.claude/skills/scroll-drama/` in Claude Code. Reload your agent if it has already scanned its skills. Other tools supporting SKILL.md, such as Cursor, can use the same source through a compatible installer.

</details>

## What changes in the design?

An agent that hears “make it premium” might animate twelve cards in a row. A thirteenth is expected to solve the problem any day now.

| Design decision | Example |
| --- | --- |
| Pick a subject and an action | The ring opens, exposing the aperture. |
| Direct the handoff | The rim stays aligned while the instrument scale replaces the glass. |
| Keep the scene reversible | Scroll back halfway. The rim and the scale still share a center. |
| Compose the quiet version | Put the dial and its labels in normal reading order without a long sticky section. |
| Check the actual site | Test touch, keyboard, short screens, reverse scroll, reduced motion and the main action. |

## Interactive examples

[![Blue axonometric pavilion separates into roof, walls and base alongside a lime typography study cutting SHIFT into FORM](docs/studies.gif)](https://hemreduru.github.io/scroll-drama/#studies)

| Study | What to try | Source |
| --- | --- | --- |
| [Optical sculpture](https://hemreduru.github.io/scroll-drama/) | Scroll or scrub the ring. Move the pointer across it to shift the view. | [Canvas projection](docs/art.mjs) |
| [Exploded pavilion](https://hemreduru.github.io/scroll-drama/#structure) | Lift the roof while the foundation holds still. | [Geometry](docs/art.mjs) |
| [Type cut](https://hemreduru.github.io/scroll-drama/#type) | Scrub a staggered transition between two words. | [Clipping](docs/art.mjs) |
| [Kırma](examples/pavilion) | Follow an orange crease from a flat drawing into a folded roof. This Turkish example uses Python, SVG and the optional scene helper. | [WSGI server](examples/pavilion/app.py) |

The live studies are hand-authored examples of the techniques. Kırma is a separate trial built by a coding agent given the skill and an architecture brief. The examples demonstrate possible outcomes. The skill does not prescribe a house style.

### Prompts to steal

**An editorial archive with existing PHP templates**

> Use Scroll Drama to make a magazine cover fold into the issue index. Keep our PHP templates. I want normal links, a usable index without JavaScript and one memorable transition.

**A product page with React and GSAP already installed**

> Use Scroll Drama to take the viewer from the side profile of a chair to its floor plan. Use our supplied dimensions, preserve the current checkout and show the plan directly on short screens.

**CSS only**

> Use Scroll Drama on this public report. Make the year in the chapter heading reveal a photograph. Keep the HTML readable and deliver an intentional still where scroll timelines are unavailable.

## Frequently asked questions

**Is Scroll Drama a JavaScript library?**

It is a set of instructions and design references for a coding agent. An optional [small ES module](skills/scroll-drama/assets/scene.mjs) calculates local scroll progress, responds to reduced motion and cleans up listeners.

**What languages and frameworks work?**

The workflow applies to web output across languages. A Python, PHP, Go, Ruby or .NET server can keep rendering its pages. Browser motion uses the project's CSS, SVG, JavaScript, compiled frontend or other supported renderer. The guide covers vanilla sites, React, Next.js, Vue, Svelte, GSAP, Motion and WebGL. See the [runtime guide](skills/scroll-drama/references/runtime.md) for choices and tradeoffs.

**Does every request need 3D?**

No. A type mask can reveal a chapter title perfectly well. The GPU has a family.

**What gets installed?**

One skill folder containing Markdown, interface metadata, an MIT license and a browser helper. No lifecycle hooks, API keys, paid services or telemetry in the skill. Your agent and installer have their own settings and terms.

## Source and verification

- [Shot recipes](skills/scroll-drama/references/shots.md) include five techniques, responsive alternatives and links to original design studies.
- [Review pass](skills/scroll-drama/references/review.md) covers continuity, input, accessibility and performance.
- [Agent Skills](https://agentskills.io/specification), [MDN scroll timelines](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) and [W3C motion guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) inform the implementation.

With Python 3.10+ and Node.js 22+ you can run these from the repository root.

```sh
node --test
python -m http.server 8080 --bind 127.0.0.1 --directory docs
```

Open [the studies](http://127.0.0.1:8080/) locally. To test and run the Python example in a second terminal, use the commands below.

```sh
cd examples/pavilion
python check.py
python app.py
```

Open [Kırma](http://127.0.0.1:8000/). The example check samples 1,001 poses and checks shared edges, reverse progress and agreement with the server-rendered SVG. To regenerate the README previews, install `@napi-rs/canvas` and `gifenc` as development tools and run `node tools/render.mjs` from the repository root.

## License

[MIT](LICENSE) © 2026 [hemreduru](https://github.com/hemreduru). The demo's bundled Familjen Grotesk font retains its [SIL Open Font License](docs/OFL.txt). The downloadable skill contains no fonts.
