# Trinkets

Trinkets helps your coding agent create small, animated illustrations for websites and apps. Describe what to draw and what should move. Your agent builds it directly in your project.

![Trinkets examples, including an instant camera, a turntable, a toaster and two views of a latte](skills/trinkets/references/materials.png)

## Install

Run this in your project, choose your coding agent, then start a new session.

```sh
npx skills add j4yke/trinkets --skill trinkets
```

## Try it

> Use $trinkets to draw an 80px red toaster. When I tap it, push the lever down, then pop the toast up.

> Use $trinkets to draw a latte in a green ceramic cup from directly above. On hover, make the foam form a heart.

> Use $trinkets to draw a still illustration of a folded map with a glossy red pin for an empty state.

For more control, specify the size, viewing angle, materials and what should stay still. Trinkets also accounts for touch, keyboard focus and reduced motion.

## Give feedback

Tell your agent what looked wrong and how you fixed it. Ask it to remember the correction for your project, or use `$trinkets feedback` to draft a [public lesson proposal](https://github.com/j4yke/trinkets/issues/new?template=lesson.yml). You review and submit it yourself.
