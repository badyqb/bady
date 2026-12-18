# AGENTS.md: The life of a search bar

An interactive talk about designing a search bar, told in about 80 short beats.
One live component sits on a white page. A camera zooms around it, and italic
"thoughts" (the narrator's inner voice) appear beside it. Each key press changes
one small thing. There is no framework and no build step.

## Files

| File | What it holds |
|------|---------------|
| `index.html` | The world (`#world`), which the camera moves. Inside it: the phone frame (`#device`) and the one search bar (`#sb`), including every stakeholder extra. Outside it: the thoughts, the hidden controls, notes and toast. |
| `styles.css` | Theme variables first. Then the camera, the device, the component states, the extras, the popover, the thoughts and the chrome. |
| `app.js` | `MOMENTS` (chapters and speaker notes), `BEATS` (the talk), `INITIAL` (the bare component), demo data, and the engine: state folding, camera, thoughts, typing, routing and keys. |

## Run it

```bash
cd search-story && python3 -m http.server 8000
```

Open `http://localhost:8000/#1`. Opening `index.html` directly works too.

## How the talk works

- **Beats fold.** A beat only says what changes. `stateAt(n)` replays beats
  1 to n onto `INITIAL`. Because of that, any beat can be a deep link (`#45`),
  and back/forward always land on the right state.
- **Measure, then animate.** `render()` switches transitions off, applies the
  new state, and measures where the box and thoughts will end up. It then
  restores the old state, turns transitions back on and applies the new state,
  so CSS animates the change. The camera and thoughts head straight for their
  final positions.
- **Thoughts.** A fresh thought clears the old ones. A `+` thought adds to the
  current one, and older parts turn grey. They hug the box (or the phone), and
  are clamped to stay on screen.
- **Typing and replay** only perform when you move forward one beat. Jumping
  around shows the end result instantly.

## Write a beat

```js
{ m: 3,                                   // moment (chapter) number
  set: { radius: 'pill', placeholder: 'Search' },   // what changes (keys: see INITIAL)
  zoom: { on: 'left', by: 3 },            // 'box' | 'left' | 'right'; by = scale
  say: '+very round?',                    // 'fresh' | '+add' | '+\nadd on a new line'
  at: 'above',                            // where a fresh thought goes: above | below | center
  type: true,                             // type the new value letter by letter
  shake: true,                            // shake when this beat arrives
  replay: true }                          // replay the whole journey (uses REPLAY)
```

Component keys in `set`: `frame`, `radius` (none/sm/md/pill), `icon`
(none/left/right), `button` (text or null), `shadow` (none/soft/big/outline),
`font` (sans/serif/mono/comic), `placeholder`, `value`, `label`, `pop`
(null/results/recent/creepy/none/didyoumean/fuzzy/empty), `active`,
`highlight`, `extras` (promo, upgrade, legal, filters, ai, filter-btn, ai-row),
`device` (desktop/phone), `keyboard`, `cancel`, `focus`, `ring`, `kbd`,
`clear`, `end`.

To add a moment, add an entry to `MOMENTS` and give its beats that `m`. If you
insert beats, check `REPLAY`: it lists beat numbers.

To add a new visual state, add a key to `INITIAL`. Map it to a class or
`data-*` attribute in `apply()`, then style it in `styles.css` with something
like `.stage.has-thing .sb-field { … }`. Animate size, radius, color, shadow,
opacity and transform. Avoid jumps such as `display`.

## Keys

| Key | Action |
|-----|--------|
| → / Space / PageDown | Next beat |
| ← / Shift+Space / PageUp | Previous beat |
| Home / End | First / last beat |
| N | Speaker notes for the current moment |
| F | Focus mode: no controls at all, for recording |
| S | Typing sounds on/off (off by default) |
| / | Jump into the field, once the shortcut exists in the story |

The controls stay hidden until the pointer nears the bottom edge or Tab reaches
them. Talk keys are ignored while focus is in an input, a menu, or anywhere
inside the component. Esc in the field closes the list, then clears it, then
hands the keyboard back to the talk.

## Rules to keep

- Keep one mounted component. Never re-create `#sb`. Change it with state only.
- Keep the voice short, lowercase and honest: one idea per beat.
- Keep `prefers-reduced-motion`, 44px controls, and labels on icon-only buttons.
