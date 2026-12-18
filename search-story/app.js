/* ==========================================================================
   The life of a search bar — presentation logic
   No frameworks. One live component on stage; each step only changes
   classes, attributes and demo state. See AGENTS.md for how to add steps.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     STEPS — the whole story lives here.
     state.classes  → feature classes put on #stage (styles.css reacts to them)
     state.attrs    → attributes put on #stage (e.g. data-device="phone")
     state.value / placeholder / activeIndex → starting state of the demo input
     ------------------------------------------------------------------------ */
  const STEPS = [
    {
      id: "wireframe",
      title: "A box",
      caption: "Every component starts as a rectangle and a question: what job does it do? Here, it helps people find one transaction among thousands.",
      note: "Start here. Before pixels, name the job. Our search bar has one: get people to the right transaction fast. Everything after this serves that sentence.",
      state: { classes: [], placeholder: "search…" },
    },
    {
      id: "label",
      title: "Make it real",
      caption: "A native input with a visible label. Placeholders vanish when you type, so they can't be the label.",
      note: "We swap the sketch for a real input and add a label. Notice the placeholder is a hint, not the name. Click it and type, it already works.",
      state: { classes: ["f-solid", "f-label"], placeholder: "Search" },
    },
    {
      id: "shape",
      title: "Shape & rhythm",
      caption: "Height, radius and a magnifier tell people what this is before they read a word.",
      note: "A 56px height gives a generous tap target. The rounded corners and the icon do the explaining. Recognition beats reading.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon"], placeholder: "Merchant, amount or note" },
    },
    {
      id: "clear",
      title: "A way out",
      caption: "Once there's text, offer a one-tap reset. It only appears when it's useful.",
      note: "I've typed 'grab'. The clear button appears only when there's something to clear. Try it, then type again: it comes back.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-clear"], value: "grab", placeholder: "Merchant, amount or note" },
    },
    {
      id: "focus",
      title: "Show where you are",
      caption: "A visible focus ring isn't decoration. It's how keyboard users know where they are.",
      note: "Here's the focus state, shown on purpose. A 4px soft ring with a firm border passes contrast checks and still feels calm. Tab into it to see the real one.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-clear", "f-focus", "f-focus-demo"], placeholder: "Merchant, amount or note" },
    },
    {
      id: "suggest",
      title: "Suggest as you type",
      caption: "Results show up in a popover anchored to the field, so people never lose their place.",
      note: "Typing 'pay' opens suggestions right under the field. Edit the text live: the list filters on every keystroke.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-clear", "f-focus", "f-pop"], value: "pay", placeholder: "Merchant, amount or note" },
    },
    {
      id: "highlight",
      title: "Highlight & steer",
      caption: "Mark what matched, and let the arrow keys move through options. Enter picks one, Escape closes.",
      note: "Two small upgrades. The matched letters are marked, so scanning is faster. And the first row is active: arrow keys move it, Enter selects. Click in and try.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-clear", "f-focus", "f-pop", "f-highlight"], value: "pay", activeIndex: 0, placeholder: "Merchant, amount or note" },
    },
    {
      id: "empty",
      title: "When nothing matches",
      caption: "A dead end should still point somewhere. Say what happened and suggest the next move.",
      note: "No results for 'crypto'. Before this step the popover just disappeared, and people wondered if it was broken. Now it explains, and suggests a next step.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-clear", "f-focus", "f-pop", "f-highlight", "f-states"], value: "crypto", placeholder: "Merchant, amount or note" },
    },
    {
      id: "mobile",
      title: "Fit in a pocket",
      caption: "On a phone, the field takes the full width, Cancel replaces the shortcut hint, and the list gets simpler.",
      note: "Same component, smaller screen. A Cancel button slides in, and the amounts drop out to keep rows readable. Nothing was rebuilt: it's all the same elements.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-clear", "f-focus", "f-pop", "f-highlight", "f-states"], attrs: { "data-device": "phone" }, value: "pay", placeholder: "Search" },
    },
    {
      id: "polish",
      title: "Polished & accessible",
      caption: "Combobox roles, live result counts, a '/' shortcut, amounts at a glance and calm motion. Ready to ship.",
      note: "Final form. Screen readers hear it as a combobox with a live result count. Press slash anywhere to jump in. Clear the field and click it: recent searches appear. That's the life of a search bar.",
      state: { classes: ["f-solid", "f-label", "f-shape", "f-icon", "f-clear", "f-focus", "f-pop", "f-highlight", "f-states", "f-polish"], value: "pay", placeholder: "Merchant, amount or note" },
    },
  ];

  /* Demo data: what the search bar searches */
  const TRANSACTIONS = [
    { name: "PayNow to Mum", meta: "Transfer · 12 Dec", amount: "−S$200.00" },
    { name: "Grab ride to Raffles Place", meta: "Transport · 11 Dec", amount: "−S$14.20" },
    { name: "PayPal · Figma", meta: "Software · 10 Dec", amount: "−S$22.00" },
    { name: "Payment to Netflix", meta: "Subscription · 8 Dec", amount: "−S$19.98" },
    { name: "Kopi at Tiong Bahru", meta: "Food · 7 Dec", amount: "−S$3.40" },
    { name: "PayLah! top-up", meta: "Wallet · 5 Dec", amount: "+S$50.00" },
    { name: "Salary · Acme Pte Ltd", meta: "Income · 1 Dec", amount: "+S$6,400.00" },
    { name: "Transfer to Savings", meta: "Transfer · 1 Dec", amount: "−S$1,000.00" },
    { name: "GrabFood · Hawker Chan", meta: "Food · 29 Nov", amount: "−S$11.60" },
    { name: "Spotify Premium", meta: "Subscription · 28 Nov", amount: "−S$10.98" },
  ];
  const RECENT = [TRANSACTIONS[1], TRANSACTIONS[0], TRANSACTIONS[6]];
  const MAX_RESULTS = 5;

  /* ------------------------------------------------------------------------
     DOM
     ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const stage = $("stage");
  const sb = $("sb");
  const input = $("sbInput");
  const clearBtn = $("sbClear");
  const cancelBtn = $("sbCancel");
  const pop = $("sbPop");
  const list = $("sbList");
  const emptyTitle = $("sbEmptyTitle");
  const status = $("sbStatus");
  const caption = $("caption");
  const prevBtn = $("prevBtn");
  const nextBtn = $("nextBtn");
  const menuBtn = $("menuBtn");
  const menu = $("chapterMenu");
  const notes = $("notes");
  const notesBtn = $("notesBtn");
  const focusBtn = $("focusBtn");
  const toast = $("toast");

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const total = STEPS.length;
  // Every attribute any step uses, so we can remove the ones a step doesn't set
  const ALL_ATTRS = [...new Set(STEPS.flatMap((s) => Object.keys(s.state.attrs || {})))];

  let current = 0; // 1-based once rendered
  const demo = { items: [], active: -1, dismissed: false, mode: "closed" };

  const has = (cls) => stage.classList.contains(cls);
  const pad = (n) => String(n).padStart(2, "0");

  /* ------------------------------------------------------------------------
     ROUTING — #1 … #N in the URL hash
     ------------------------------------------------------------------------ */
  function parseHash() {
    const m = /^#(\d+)$/.exec(window.location.hash);
    const n = m ? parseInt(m[1], 10) : NaN;
    return n >= 1 && n <= total ? n : null;
  }

  function syncFromHash() {
    const n = parseHash();
    if (n === null) {
      history.replaceState(null, "", "#1"); // clamp anything invalid to #1
      render(1);
    } else if (n !== current) {
      render(n);
    }
  }

  function go(n) {
    const target = Math.min(Math.max(n, 1), total);
    if (target === current) return;
    window.location.hash = "#" + target; // adds a history entry for back/forward
    render(target); // render now, so rapid key presses never skip a step
  }

  /* ------------------------------------------------------------------------
     RENDER A STEP
     ------------------------------------------------------------------------ */
  function render(n) {
    const changed = n !== current;
    current = n;
    const step = STEPS[n - 1];
    const s = step.state;

    // 1. Classes + attributes on the stage
    stage.className = ["stage", ...s.classes].join(" ");
    ALL_ATTRS.forEach((a) => stage.removeAttribute(a));
    Object.entries(s.attrs || {}).forEach(([k, v]) => stage.setAttribute(k, v));

    // 2. Demo input state
    input.placeholder = s.placeholder || "Search";
    input.value = s.value || "";
    demo.active = typeof s.activeIndex === "number" ? s.activeIndex : -1;
    demo.dismissed = false;
    updateDemo();

    // 3. Caption, chrome, notes
    $("kickerNum").textContent = pad(n);
    $("stepTitle").textContent = step.title;
    $("stepCaption").textContent = step.caption;
    $("notesText").textContent = step.note || "No notes for this step.";
    $("counter").textContent = n + " / " + total;
    $("progressFill").style.width = (n / total) * 100 + "%";
    prevBtn.disabled = n === 1;
    nextBtn.disabled = n === total;
    menu.querySelectorAll(".chapter-item").forEach((el, i) => {
      if (i === n - 1) el.setAttribute("aria-current", "step");
      else el.removeAttribute("aria-current");
    });
    document.title = step.title + " · The life of a search bar";
    $("stepAnnounce").textContent = "Step " + n + " of " + total + ": " + step.title;

    if (changed && !reduceMotion.matches && caption.animate) {
      caption.animate(
        [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }],
        { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
      );
    }
  }

  /* ------------------------------------------------------------------------
     THE LIVE DEMO — filtering, popover, keyboard inside the combobox
     ------------------------------------------------------------------------ */
  function filter(q) {
    const needle = q.toLowerCase();
    return TRANSACTIONS.filter((t) => t.name.toLowerCase().includes(needle)).slice(0, MAX_RESULTS);
  }

  // Build "text with <mark>match</mark>" using DOM nodes (no innerHTML)
  function highlight(text, q) {
    const frag = document.createDocumentFragment();
    const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) {
      frag.append(text);
      return frag;
    }
    const mark = document.createElement("mark");
    mark.textContent = text.slice(i, i + q.length);
    frag.append(text.slice(0, i), mark, text.slice(i + q.length));
    return frag;
  }

  function updateDemo() {
    const q = input.value.trim();
    sb.classList.toggle("has-value", input.value.length > 0);

    let mode = "closed";
    let items = [];
    if (has("f-pop") && !demo.dismissed) {
      if (q) {
        items = filter(q);
        mode = items.length ? "results" : has("f-states") ? "empty" : "closed";
      } else if (has("f-polish") && document.activeElement === input) {
        items = RECENT;
        mode = "recent";
      }
    }
    demo.items = items;
    demo.mode = mode;
    if (demo.active >= items.length) demo.active = items.length - 1;
    if (!has("f-highlight")) demo.active = -1;

    // Rebuild the option rows
    list.replaceChildren(
      ...items.map((t, i) => {
        const li = document.createElement("li");
        li.className = "sb-option" + (i === demo.active ? " is-active" : "");
        li.id = "sb-opt-" + i;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", i === demo.active ? "true" : "false");

        const avatar = document.createElement("span");
        avatar.className = "opt-avatar";
        avatar.setAttribute("aria-hidden", "true");
        avatar.textContent = t.name.charAt(0);

        const body = document.createElement("span");
        body.className = "opt-body";
        const name = document.createElement("span");
        name.className = "opt-name";
        name.append(mode === "results" ? highlight(t.name, q) : t.name);
        const meta = document.createElement("span");
        meta.className = "opt-meta";
        meta.textContent = t.meta;
        body.append(name, meta);

        const amount = document.createElement("span");
        amount.className = "opt-amount" + (t.amount.startsWith("+") ? " is-positive" : "");
        amount.textContent = t.amount;

        li.append(avatar, body, amount);
        // mousedown + preventDefault keeps focus in the input
        li.addEventListener("mousedown", (e) => e.preventDefault());
        li.addEventListener("click", () => choose(i));
        return li;
      })
    );

    emptyTitle.textContent = "No matches for “" + q + "”";
    pop.dataset.mode = mode;
    const open = mode !== "closed";
    sb.classList.toggle("is-open", open);
    input.setAttribute("aria-expanded", String(open));
    if (open && demo.active >= 0) input.setAttribute("aria-activedescendant", "sb-opt-" + demo.active);
    else input.removeAttribute("aria-activedescendant");

    // Clear/Cancel only join the tab order when visible
    clearBtn.tabIndex = has("f-clear") && input.value ? 0 : -1;
    cancelBtn.tabIndex = stage.getAttribute("data-device") === "phone" ? 0 : -1;

    const statusText =
      mode === "results" ? items.length + (items.length === 1 ? " result" : " results") + " available"
      : mode === "empty" ? "No results"
      : mode === "recent" ? "Recent searches shown"
      : "";
    if (status.textContent !== statusText) status.textContent = statusText;
  }

  function choose(i) {
    const item = demo.items[i];
    if (!item) return;
    input.value = item.name;
    demo.dismissed = true;
    demo.active = -1;
    updateDemo();
    input.focus();
  }

  input.addEventListener("input", () => {
    demo.dismissed = false;
    demo.active = has("f-highlight") && input.value.trim() ? 0 : -1;
    updateDemo();
  });
  input.addEventListener("focus", updateDemo);
  input.addEventListener("blur", updateDemo);

  input.addEventListener("keydown", (e) => {
    const n = demo.items.length;
    const open = demo.mode !== "closed";
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!has("f-highlight")) return;
      e.preventDefault();
      if (!open) {
        demo.dismissed = false;
        updateDemo();
        return;
      }
      if (!n) return;
      const dir = e.key === "ArrowDown" ? 1 : -1;
      demo.active = demo.active < 0 ? (dir > 0 ? 0 : n - 1) : (demo.active + dir + n) % n;
      updateDemo();
      const el = document.getElementById("sb-opt-" + demo.active);
      if (el) el.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      if (open && demo.active >= 0) {
        e.preventDefault();
        choose(demo.active);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      if (open) {
        demo.dismissed = true;
        updateDemo();
      } else if (input.value) {
        input.value = "";
        updateDemo();
      } else {
        input.blur(); // hand the keyboard back to the slides
      }
    }
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    demo.dismissed = false;
    demo.active = -1;
    input.focus();
    updateDemo();
  });

  cancelBtn.addEventListener("click", () => {
    input.value = "";
    demo.active = -1;
    input.blur();
    updateDemo();
  });

  /* ------------------------------------------------------------------------
     CHAPTER MENU
     ------------------------------------------------------------------------ */
  STEPS.forEach((step, i) => {
    const li = document.createElement("li");
    li.setAttribute("role", "none");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chapter-item";
    btn.setAttribute("role", "menuitem");
    btn.tabIndex = -1;
    const num = document.createElement("span");
    num.className = "chapter-num";
    num.textContent = pad(i + 1);
    btn.append(num, step.title);
    btn.addEventListener("click", () => {
      closeMenu(true);
      go(i + 1);
    });
    li.append(btn);
    menu.append(li);
  });
  const menuItems = () => [...menu.querySelectorAll(".chapter-item")];

  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    const items = menuItems();
    (items[current - 1] || items[0]).focus();
  }
  function closeMenu(returnFocus) {
    if (menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    if (returnFocus) menuBtn.focus();
  }

  menuBtn.addEventListener("click", () => (menu.hidden ? openMenu() : closeMenu(false)));

  menu.addEventListener("keydown", (e) => {
    const items = menuItems();
    const i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
    else if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
    else if (e.key === "Escape" || e.key === "Tab") { if (e.key === "Escape") e.preventDefault(); closeMenu(e.key === "Escape"); }
  });

  document.addEventListener("pointerdown", (e) => {
    if (!menu.hidden && !e.target.closest(".chapters")) closeMenu(false);
  });

  /* ------------------------------------------------------------------------
     NOTES + FOCUS MODE
     ------------------------------------------------------------------------ */
  function toggleNotes(force) {
    const show = typeof force === "boolean" ? force : notes.hidden;
    notes.hidden = !show;
    notesBtn.setAttribute("aria-pressed", String(show));
  }

  let toastTimer;
  function showToast(text) {
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 1400);
  }

  function toggleFocus() {
    const on = !document.body.classList.contains("is-focus");
    document.body.classList.toggle("is-focus", on);
    focusBtn.setAttribute("aria-pressed", String(on));
    if (on) {
      closeMenu(false);
      if (document.activeElement && document.activeElement.closest(".chrome")) document.activeElement.blur();
      showToast("Focus mode · press F to exit");
    }
  }

  notesBtn.addEventListener("click", () => toggleNotes());
  focusBtn.addEventListener("click", toggleFocus);
  prevBtn.addEventListener("click", () => go(current - 1));
  nextBtn.addEventListener("click", () => go(current + 1));

  /* ------------------------------------------------------------------------
     GLOBAL KEYBOARD — never steals keys while you're typing or in a menu
     ------------------------------------------------------------------------ */
  function isInteractiveContext(el) {
    if (!el || el === document.body) return false;
    if (el.isContentEditable) return true;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return true;
    return !!el.closest('[role="menu"], [role="listbox"], [role="combobox"], [contenteditable=""], [contenteditable="true"], .sb');
  }

  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const el = document.activeElement;
    if (isInteractiveContext(el)) return;

    const onButton = el && el.closest("button, a, [role='button']");
    const key = e.key;

    if (key === "ArrowRight" || key === "PageDown") { e.preventDefault(); go(current + 1); }
    else if (key === "ArrowLeft" || key === "PageUp") { e.preventDefault(); go(current - 1); }
    else if (key === " " || key === "Spacebar") {
      if (onButton) return; // let Space press the focused button instead
      e.preventDefault();
      go(e.shiftKey ? current - 1 : current + 1);
    }
    else if (key === "Home") { e.preventDefault(); go(1); }
    else if (key === "End") { e.preventDefault(); go(total); }
    else if (key === "n" || key === "N") { toggleNotes(); }
    else if (key === "f" || key === "F") { toggleFocus(); }
    else if (key === "/" && has("f-polish")) { e.preventDefault(); input.focus(); }
    else if (key === "Escape") { toggleNotes(false); }
  });

  /* ------------------------------------------------------------------------
     START
     ------------------------------------------------------------------------ */
  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
  // Turn transitions on only after the first state has painted
  requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.remove("no-anim")));
})();
