# Trinkets

Make small, animated illustrations with your AI assistant. Describe an object and tell it what moves.

[![Download for Claude](.github/download-claude.svg)](https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip) [![Download for ChatGPT](.github/download-chatgpt.svg)](https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip)

## Try it in chat

Paste the repository link into a chat that can read GitHub and describe what you want.

```text
Use https://github.com/j4yke/trinkets to draw a red toaster that pops toast on tap.
```

The [full skill instructions](https://raw.githubusercontent.com/j4yke/trinkets/main/skills/trinkets/SKILL.md) and [visual references](https://raw.githubusercontent.com/j4yke/trinkets/main/skills/trinkets/references/materials.png) are public. If only this page is available, use the drawing guide below to create a self-contained HTML preview with inline SVG and CSS. For a quick demo, try a pop-up toaster, a spinning record and a camera that prints a photo.

![Trinkets examples, including an instant camera, a turntable, a toaster and two views of a latte](skills/trinkets/references/materials.png)

## Drawing guide

- **Shape.** Start with an original silhouette in an 80 × 80 SVG viewBox. Display it at 64–128px. Leave room for shadows and the full range of motion.
- **Perspective.** Draw every part from the same angle. From overhead, a cup has a circular rim and a narrow solid handle. At three quarters, the rim is elliptical and the handle can show an opening.
- **Materials.** Light the object from the upper left. Give enamel a curved highlight, steel alternating bright and dark bands, and glass a pale edge with a small white reflection. Use one strong accent color and a soft contact shadow.
- **Movement.** Animate the working parts around their physical hinges or axles. Keep the housing still. For the toaster, clip the bread behind the front panel, lower it with the lever, then spring it up and let it settle.
- **Interaction.** Use a button for tap and keyboard activation. Keep the object recognizable at rest, support replay and show a clear still pose for reduced motion.

## Install for repeated use

Both buttons download the same `trinkets.zip` with the instructions, examples and reference images.

**ChatGPT** · Open **Plugins** → **Skills** → **Add** → **Upload from your computer** and select the ZIP. If your workspace doesn't have [Skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), [try the chat prompt](#try-it-in-chat).

**Claude** · Upload the ZIP as-is in [Plugins](https://claude.ai/plugins) → **Add** → **Upload plugin**. If your sidebar shows **Customize**, use **Skills** → **+** → **Create skill** → **Upload a skill**. Then ask Claude to use Trinkets.

**Claude Code, Codex and other coding agents** · Run this in your project, select your agent and start a new session.

```sh
npx skills add j4yke/trinkets --skill trinkets
```

## Give feedback

Tell your agent what looked wrong and how you fixed it. Ask it to remember the correction for your project, or use `$trinkets feedback` to draft a [public lesson proposal](https://github.com/j4yke/trinkets/issues/new?template=lesson.yml). You review and submit it yourself.
