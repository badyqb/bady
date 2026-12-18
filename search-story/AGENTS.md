# AGENTS.md: The life of a search bar

An interactive, single-page presentation. One live search bar stays mounted in
the centre of the screen, and each step morphs it with CSS classes and
attributes. There is no slide swapping, no framework, and no build step.

## Files

| File         | What it holds |
|--------------|---------------|
| `index.html` | Markup: caption, the one component (`#sb`), the phone frame (`#device`), and the presenter chrome (bar, chapter menu, notes, toast). |
| `styles.css` | Theme variables at the top (colors, type, spacing, radii, shadows, motion), then the stage, the component states, the chrome, responsive rules and reduced motion. |
| `app.js`     | The `STEPS` array, demo data, hash routing, rendering, the live combobox behavior, and keyboard handling. |

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
cd search-story && python3 -m http.server 8000
```

Then visit `http://localhost:8000/#1`.

## How a step works

`render(n)` in `app.js` does the following, in order:

1. It sets `#stage`'s class list to `stage` plus `state.classes`.
2. It removes every attribute any step uses, then applies `state.attrs`.
3. It resets the demo input to `state.value`, `state.placeholder` and `state.activeIndex`.
4. It updates the caption, counter, progress bar, notes and chapter menu.

Because the DOM never changes, CSS transitions animate the change from one step
to the next.

### Feature classes (in `styles.css`)

| Class          | Effect |
|----------------|--------|
| *(none)*       | Dashed wireframe box, monospace text. |
| `f-solid`      | Real input: solid border, white surface, sans text. |
| `f-label`      | Visible label above the field. |
| `f-shape`      | 56px height, radius, padding, soft shadow. |
| `f-icon`       | Magnifier icon. |
| `f-clear`      | Clear button, shown only when the field has text. |
| `f-focus`      | Designed focus ring on real focus. |
| `f-focus-demo` | Forces the ring to show, so a slide can demo it without stealing focus. |
| `f-pop`        | Suggestions popover while typing. |
| `f-highlight`  | Marked matches, plus an active row you move with the arrow keys. |
| `f-states`     | Empty state when nothing matches. Without it, the popover just closes. |
| `f-polish`     | `/` shortcut and hint, amounts, footer key hints, recent searches on an empty focus. |
| `data-device="phone"` (attr) | Phone frame, app bar, Cancel button, simpler rows. |

Runtime classes on `#sb` (`has-value`, `is-open`) come from typing, not from
steps.

## Add a step

1. Add an object to `STEPS` in `app.js`, at the position you want:

   ```js
   {
     id: "loading",                      // unique slug
     title: "Waiting, gracefully",       // shown as h1 and in the chapter menu
     caption: "One-line story for the audience.",
     note: "Optional speaker script (press N).",
     state: {
       classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-loading"],
       attrs: { "data-tone": "busy" },   // optional
       value: "pay",                     // optional starting text
       placeholder: "Search",            // optional
       activeIndex: 0,                   // optional highlighted row
     },
   },
   ```

2. If you introduced a new class or attribute, style it in `styles.css` under
   the component section. Use selectors like `.stage.f-loading .sb-field { … }`.
   Transition only properties that can animate, such as size, radius, color,
   shadow, opacity and transform.
3. Steps renumber automatically. The hash, counter and menu all come from the
   array's length.

To change the component itself (for example, a notification banner instead of a
search bar), replace the `#sb` markup, its CSS section, the `TRANSACTIONS` demo
data and `updateDemo()`. Routing, chrome and keyboard code don't need changes.

## Keyboard

| Key                         | Action |
|-----------------------------|--------|
| → / Space / PageDown        | Next step |
| ← / Shift+Space / PageUp    | Previous step |
| Home / End                  | First / last step |
| N                           | Toggle speaker notes |
| F                           | Toggle focus mode (hides all chrome) |
| / (final step)              | Focus the search field |
| Esc                         | Close the menu or notes. In the field: close the list, clear the text, then leave the field. |

Navigation keys are ignored while focus is in an input, textarea, select,
contenteditable element, the chapter menu, or anywhere inside the component.
Space is also left alone when a button has focus, so the button gets pressed
instead.

## Rules to keep

- Keep one mounted component. Don't swap slides or re-create `#sb`.
- Keep theme values in the `:root` block.
- Keep the `prefers-reduced-motion` block, and the 44px minimum for controls.
- Icon-only buttons need an `aria-label`.
