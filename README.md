![Trinkets — a toaster pops, the dot on the i bounces, and a camera prints a photo](.github/trinkets-banner.svg)

<p align="center">
  <strong>Give a little object a job.</strong><br>
  Trinkets is a skill that helps your AI assistant draw and animate tiny SVGs.
</p>

<p align="center">
  <a href="https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip"><img alt="Download for Claude" src=".github/download-claude.svg"></a>
  <a href="https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip"><img alt="Download for ChatGPT" src=".github/download-chatgpt.svg"></a>
</p>

## Try it in chat

Paste this into a chat that can read GitHub.

```text
Use https://github.com/j4yke/trinkets
Draw a little red toaster.
On tap, lower the lever, pause,
then pop the toast.
Show me an HTML preview.
```

Swap the toaster for an object that fits your interface. Give it a trigger and one thing to do.

| Where it goes | What to ask for |
| --- | --- |
| An upload button | Print a tiny photo from an instant camera. Let the colors develop as the file uploads. |
| A saved place | Drop a red pin onto a folded map. Send a single ripple across the paper where the tip lands. |
| A café loyalty card | Pour a little milk heart into a green cup of coffee when I earn a stamp. |

## Install Trinkets

Both buttons download the same [`trinkets.zip`](https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip). Upload it as-is to keep the instructions, examples and reference images together.

- **Claude** · Open [Plugins](https://claude.ai/plugins) → **Add** → **Upload plugin**. If you see **Customize**, use **Skills** → **+** → **Create skill** → **Upload a skill**.
- **ChatGPT** · Open **Plugins** → **Skills** → **Add** → **Upload from your computer**. If your workspace doesn’t have [Skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), [try the chat prompt](#try-it-in-chat).
- **Claude Code, Codex and other coding agents** · Run this in your project, select your agent and start a new session.

```sh
npx skills add j4yke/trinkets --skill trinkets
```

## Look closer

Compare the two cups in the bottom row. At a three-quarter angle you can see through the handle. From directly above, the loop turns into a narrow strip of green.

![Eighteen Trinkets studies showing paper, metal, enamel, glass and two views of a latte](skills/trinkets/references/materials.png)

### Drawing guide

Read the [full skill](https://raw.githubusercontent.com/j4yke/trinkets/main/skills/trinkets/SKILL.md) and [materials sheet](https://raw.githubusercontent.com/j4yke/trinkets/main/skills/trinkets/references/materials.png). If this page is all you can access, use the guide below to make a self-contained HTML preview with inline SVG and CSS.

- **Start with the silhouette.** Draw an original object in an 80 × 80 SVG viewBox. Check it at 64–128 px and leave room for shadows and movement.
- **Pick one viewpoint.** Project every part from the same angle. An overhead cup has a circular rim and a solid-looking handle. At three quarters, the rim becomes an ellipse and the handle can show an opening.
- **Light it from the upper left.** Give enamel a curved highlight, steel alternating bright and dark bands, and glass a pale edge with a small white reflection. Use one strong accent color and a soft contact shadow.
- **Move the working parts.** Turn wheels around their axles. Keep the toaster still, clip the bread behind the front panel and lower it with the lever. Let it spring up and settle.
- **Make it replayable.** Use a button for tap and keyboard activation. Keep the object recognizable at rest and show a clear still pose for reduced motion.

## Teach Trinkets a trick

Caught a coffee handle at the wrong angle? Tell your agent what looked off and how you fixed it. Ask it to remember the correction for your project, or use `$trinkets feedback` to draft a [public lesson proposal](https://github.com/j4yke/trinkets/issues/new?template=lesson.yml). You review and submit it yourself.
