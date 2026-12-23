![Trinkets — a toaster pops, the dot on the i bounces, and a camera prints a photo](.github/trinkets-banner.svg)

<p align="center">
  <strong>Give a little object a job.</strong><br>
  Trinkets is a skill that helps your AI assistant draw and animate tiny SVGs.
</p>

<p align="center">
  <a name="install-trinkets"></a><strong>Install for Claude Code or Codex</strong>
</p>

```sh
npx skills add j4yke/trinkets --skill trinkets
```

Run this in your project folder, select your agent, then start a new session.

<details>
<summary>Download the ZIP for Claude or ChatGPT</summary>

<p align="center">
  <a href="https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip"><img alt="Download for Claude" src=".github/download-claude.svg"></a>
  <a href="https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip"><img alt="Download for ChatGPT" src=".github/download-chatgpt.svg"></a>
</p>

Both buttons download the same [`trinkets.zip`](https://github.com/j4yke/trinkets/releases/latest/download/trinkets.zip). Upload the ZIP as-is.

- **Claude** · Open [Plugins](https://claude.ai/plugins) → **Add** → **Upload plugin**. If you see **Customize**, use **Skills** → **+** → **Create skill** → **Upload a skill**.
- **ChatGPT** · Open **Plugins** → **Skills** → **Add** → **Upload from your computer**. If your workspace doesn’t have [Skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt), [try the chat prompt](#try-it-in-chat).

</details>

## Try it in chat

Paste this into a chat that can read GitHub.

```text
Use https://github.com/j4yke/trinkets
Draw a little red toaster.
On tap, lower the lever, pause,
then pop the toast.
Show me an HTML preview.
```

## Example prompts

Try one of these in the same chat. Each preview links to the animated SVG.

| Preview | Prompt |
| :---: | --- |
| [![Red pin landing on a map](.github/examples/saved-place.svg)](https://raw.githubusercontent.com/j4yke/trinkets/main/.github/examples/saved-place.svg) | **Save a place** · Drop a red pin onto the end of a dotted route on a folded map. Send out one blue ripple when the tip lands. |
| [![Mint pocket TV switching on](.github/examples/pocket-tv.svg)](https://raw.githubusercontent.com/j4yke/trinkets/main/.github/examples/pocket-tv.svg) | **Tune in** · Draw a mint-green pocket TV. Turn the top dial and expand a thin line into color bars. |
| [![Tonearm moving over a spinning record](.github/examples/turntable.svg)](https://raw.githubusercontent.com/j4yke/trinkets/main/.github/examples/turntable.svg) | **Play a track** · Spin a vinyl record with a blue label. Swing the tonearm onto the record, then return it to its rest as the music stops. |

## Teach Trinkets a trick

Caught a coffee handle at the wrong angle? Tell your agent what looked off and how you fixed it. Ask it to remember the correction for your project, or use `$trinkets feedback` to draft a [public lesson proposal](https://github.com/j4yke/trinkets/issues/new?template=lesson.yml). You review and submit it yourself.
