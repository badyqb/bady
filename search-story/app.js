/* ==========================================================================
   The life of a search bar
   One live component, ~80 short beats. Each beat changes a little of the
   component, moves the camera, or adds a thought. See AGENTS.md.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     MOMENTS: the chapters. The note is your speaking cue (press N).
     ------------------------------------------------------------------------ */
  const MOMENTS = [
    { title: 'A box', note: 'Open slow. Let the title type itself and the box draw around it. The joke is that it looks easy.' },
    { title: 'The magnifier', note: 'One icon, three questions. DRAFT: “in testing, people kept tapping it” is a placeholder. Swap in a real usability finding of yours.' },
    { title: 'Shape and words', note: 'Corners, copy, label, font, shadow. Land the principle: pick from the system, not from your mood.' },
    { title: 'When to search', note: 'Design meets engineering. DRAFT: the cost per request, the 90-day API limit and “half our users never press enter” are placeholders. Use your real constraints. The 90-day limit comes back in moment 7.' },
    { title: 'The list', note: 'Results, highlighting, the keyboard. Then the creepy suggestions. With money, clever feels like being watched.' },
    { title: 'Nothing found', note: 'Typos and real dead ends are different problems. DRAFT: “people search memories, not merchants” is a placeholder research finding. Swap in yours. It sets up the AI row in moment 7.' },
    { title: 'Everyone wants a spot', note: 'The pile-up. Don’t mock anyone: each request makes sense alone. The craft is giving each one a better home. Tell one real meeting story here.' },
    { title: 'A pocket', note: 'Same component, smaller world. Half the screen is keyboard, one thumb, no Escape key.' },
    { title: 'For everyone', note: 'Focus ring, a real label, combobox roles, a shortcut, a clear button. Invisible in a mockup, felt by everyone.' },
    { title: 'Done?', note: 'Pause on the finished box. Replay the journey. Then ask viewers what they would change, and stop talking.' },
  ];

  /* ------------------------------------------------------------------------
     BEATS: the whole talk. Each beat only describes what changes.
       m      moment number (1-based)
       set    changes to the component (see INITIAL for every key)
       zoom   camera: { on: 'box' | 'left' | 'right', by: scale }
       say    a thought, or a list of them.
              'text'   starts fresh (old thoughts go away)
              '+text'  adds to the current thought (older parts turn grey)
              '+\ntext' adds on a new line
              *word*  marks the word to stress (bolder on screen, shown in notes)
       at     where a fresh thought goes: 'above' | 'below' | 'center'
       type   true: type the new value letter by letter
       shake  true: shake the box when this beat arrives
       replay true: replay the whole journey from the bare box
     ------------------------------------------------------------------------ */
  const BEATS = [
    // 1. A box
    { m: 1, set: { value: 'the life of a search bar' }, zoom: { on: 'box', by: 1.7 }, type: true },
    { m: 1, set: { frame: true }, say: 'it’s a box.', at: 'below' },
    { m: 1, say: '+you type in it. things come out.' },
    { m: 1, set: { value: '', placeholder: 'Search' }, type: true, say: 'I’ve drawn hundreds of these.', at: 'above' },
    { m: 1, say: '+how *hard* can it be?' },

    // 2. The magnifier
    { m: 2, set: { icon: 'left' }, say: 'first, a magnifier. obviously.', at: 'above' },
    { m: 2, set: { icon: 'right' }, say: '+left or right?' },
    { m: 2, set: { icon: 'left' }, zoom: { on: 'left', by: 3 }, say: 'on the left, it labels the field.', at: 'below' },
    { m: 2, set: { icon: 'right' }, zoom: { on: 'right', by: 3 }, say: 'on the right, it looks like a button.', at: 'below' },
    { m: 2, say: '+in testing, people kept *tapping* it.' },
    { m: 2, say: '+it did *nothing*. they tapped *harder*.' },
    { m: 2, set: { icon: 'none', button: 'Search' }, zoom: { on: 'box', by: 1.5 }, say: 'fine. a real button?', at: 'above' },
    { m: 2, set: { button: 'Go' }, say: '+“go”? go where?' },
    { m: 2, set: { button: 'Find' }, say: '+“find” sounds like I lost my *keys*.' },
    { m: 2, set: { button: null, icon: 'left' }, say: 'no button. enter searches.', at: 'below' },
    { m: 2, say: '+the icon just says what this is.' },

    // 3. Shape and words
    { m: 3, set: { radius: 'none' }, zoom: { on: 'left', by: 3.4 }, say: 'corners.', at: 'above' },
    { m: 3, set: { radius: 'sm' }, say: '+a little round?' },
    { m: 3, set: { radius: 'pill' }, say: '+very round?' },
    { m: 3, set: { radius: 'md' }, zoom: { on: 'box', by: 1.5 }, say: 'the rest of the app uses 14px.', at: 'below' },
    { m: 3, say: '+so, 14px. consistency beats my *mood*.' },
    { m: 3, set: { placeholder: 'Search transactions' }, say: 'the words inside.', at: 'above' },
    { m: 3, set: { placeholder: 'What are you looking for today?' }, say: '+too *friendly*.' },
    { m: 3, set: { placeholder: 'Merchant, amount or note' }, say: '+useful.' },
    { m: 3, set: { label: true }, say: 'placeholders vanish when you type.', at: 'below' },
    { m: 3, say: '+so it gets a real label too.' },
    { m: 3, set: { font: 'serif' }, say: 'the font.', at: 'below' },
    { m: 3, set: { font: 'mono' }, say: '+mono?' },
    { m: 3, set: { font: 'comic' }, say: '+*no*.' },
    { m: 3, set: { font: 'sans' }, say: '+the system one. it’s already on every phone.' },
    { m: 3, set: { shadow: 'big' }, say: 'a shadow?', at: 'below' },
    { m: 3, set: { shadow: 'outline' }, say: '+just a line?' },
    { m: 3, set: { shadow: 'soft' }, say: '+a little of both. *nobody* will notice. good.' },

    // 4. When to search
    { m: 4, set: { value: 'gr' }, type: true, say: 'when does it actually search?', at: 'above' },
    { m: 4, set: { value: 'grab' }, type: true, say: '+every keystroke?' },
    { m: 4, say: 'engineering: every keystroke is a request.', at: 'below' },
    { m: 4, say: '+and every request costs *money*.' },
    { m: 4, say: '+\nalso, the API only goes back 90 days.' },
    { m: 4, say: 'on enter, then?', at: 'above' },
    { m: 4, say: '+half our users *never* press enter.' },
    { m: 4, set: { pop: 'results' }, say: 'deal: wait a beat after the typing stops.', at: 'above' },
    { m: 4, say: '+nobody’s thrilled. that’s how you know it’s *fair*.' },

    // 5. The list
    { m: 5, set: { value: 'pay' }, type: true, say: 'results, right under the box.', at: 'above' },
    { m: 5, set: { highlight: true }, say: '+bold what matched.' },
    { m: 5, set: { active: 0 }, say: '+arrows move. enter picks.' },
    { m: 5, set: { value: '', pop: 'recent', active: -1 }, say: 'an empty box? show recent searches.', at: 'above' },
    { m: 5, set: { pop: 'creepy' }, say: '+or… smart suggestions?' },
    { m: 5, say: '+aiyo. too *smart*.', shake: true },
    { m: 5, set: { pop: 'recent' }, say: 'with money, *boring* is trust.', at: 'above' },

    // 6. Nothing found
    { m: 6, set: { value: 'grbe', pop: 'none' }, type: true, say: 'a typo.', at: 'above' },
    { m: 6, say: '+“no results.” a dead end.' },
    { m: 6, set: { pop: 'didyoumean' }, say: '+“did you mean grab?” better.' },
    { m: 6, set: { pop: 'fuzzy' }, say: '+\nbest: just fix it. quietly.' },
    { m: 6, set: { value: 'dinner last friday', pop: 'empty' }, type: true, say: 'then the research came back.', at: 'above' },
    { m: 6, say: '+people don’t search merchants.' },
    { m: 6, say: '+they search *memories*.' },
    { m: 6, say: 'for now: say so, and point somewhere.', at: 'above' },

    // 7. Everyone wants a spot
    { m: 7, set: { value: '', pop: null }, zoom: { on: 'box', by: 1.6 }, say: 'then the meetings started.', at: 'above' },
    { m: 7, set: { extras: ['promo'] }, say: 'marketing: a banner. a small one.', at: 'below' },
    { m: 7, set: { extras: ['promo', 'upgrade'] }, say: '+\nsales: an upgrade button. inside the box.' },
    { m: 7, set: { extras: ['promo', 'upgrade', 'legal'] }, say: '+\nlegal: a disclaimer.' },
    { m: 7, set: { extras: ['promo', 'upgrade', 'legal', 'filters'] }, say: '+\npower users: filters. all of them.' },
    { m: 7, set: { extras: ['promo', 'upgrade', 'legal', 'filters', 'ai'], placeholder: 'Ask AI about your money' }, say: '+\nthe PM: can it be AI?' },
    { m: 7, shake: true, say: 'it’s not a search bar anymore.', at: 'above' },
    { m: 7, say: '+it’s a *hallway*.' },
    { m: 7, set: { extras: ['upgrade', 'legal', 'filters', 'ai'] }, say: 'one by one. the banner: to the home screen.', at: 'above' },
    { m: 7, set: { extras: ['legal', 'filters', 'ai'] }, say: '+\nupgrade: only when you hit the 90-day wall.' },
    { m: 7, set: { extras: ['legal', 'filter-btn', 'ai'] }, say: '+\nfilters: one button.' },
    { m: 7, set: { extras: ['legal', 'filter-btn', 'ai-row'], placeholder: 'Merchant, amount or note', value: 'dinner last friday', pop: 'results', active: -1 }, type: true, say: '+\nAI: one row, for the memory searches.' },
    { m: 7, set: { value: '', pop: null }, say: '+\nlegal: *still* in a meeting.' },

    // 8. A pocket
    { m: 8, set: { device: 'phone', extras: [] }, zoom: { on: 'box', by: 1 }, say: 'then it has to fit in a pocket.', at: 'above' },
    { m: 8, set: { keyboard: true }, say: '+and the keyboard eats half of it.' },
    { m: 8, set: { cancel: true }, say: 'no escape key. so: cancel.', at: 'above' },
    { m: 8, set: { value: 'kopi', pop: 'results' }, type: true, say: '+\none thumb, on a packed MRT.' },

    // 9. For everyone
    { m: 9, set: { device: 'desktop', keyboard: false, cancel: false, value: '', pop: null, focus: true, ring: true }, zoom: { on: 'left', by: 3 }, say: 'a focus ring, for people who use a keyboard.', at: 'above' },
    { m: 9, say: '+not a bug. please don’t *remove* it.' },
    { m: 9, zoom: { on: 'box', by: 1.5 }, say: 'a screen reader hears “search transactions, combo box.”', at: 'below' },
    { m: 9, set: { kbd: true }, say: '+\npress slash, from anywhere, to jump in.' },
    { m: 9, set: { clear: true, value: 'grab' }, type: true, say: 'a clear button, only when there’s something to clear.', at: 'below' },

    // 10. Done?
    { m: 10, set: { value: '', ring: false }, say: null },
    { m: 10, replay: true, say: 'from a box…', at: 'above' },
    { m: 10, say: '+to this.' },
    { m: 10, say: 'finished.', at: 'below' },
    { m: 10, say: '+*right*?' },
    { m: 10, set: { value: 'more slides', pop: 'empty' }, type: true, say: null },
    { m: 10, set: { end: true }, say: 'your turn. what would *you* change?', at: 'center' },
    { m: 10, say: '+\ntell me in the comments.' },
  ];

  /* Beats replayed (fast) at the end, from the bare box to the finished one */
  const REPLAY = [2, 6, 12, 15, 17, 19, 20, 24, 25, 27, 30, 31, 33, 78, 79];

  /* The component before beat 1 */
  const INITIAL = {
    frame: false, radius: 'sm', icon: 'none', button: null, shadow: 'none', font: 'sans',
    placeholder: '', value: '', label: false,
    pop: null, active: -1, highlight: false,
    extras: [], device: 'desktop', keyboard: false, cancel: false,
    focus: false, ring: false, kbd: false, clear: false, end: false,
    camera: { on: 'box', by: 1.5 },
  };

  /* Demo data */
  const TX = [
    { name: 'PayNow to Mum', meta: 'Transfer · 12 Dec', amt: '−S$200.00' },
    { name: 'Grab ride to Raffles Place', meta: 'Transport · 11 Dec', amt: '−S$14.20' },
    { name: 'PayPal · Figma', meta: 'Software · 10 Dec', amt: '−S$22.00' },
    { name: 'Payment to Netflix', meta: 'Subscription · 8 Dec', amt: '−S$19.98' },
    { name: 'Kopi at Tiong Bahru', meta: 'Food · 7 Dec', amt: '−S$3.40' },
    { name: 'PayLah! top-up', meta: 'Wallet · 5 Dec', amt: '+S$50.00' },
    { name: 'Salary · Acme Pte Ltd', meta: 'Income · 1 Dec', amt: '+S$6,400.00' },
    { name: 'GrabFood · Hawker Chan', meta: 'Food · 29 Nov', amt: '−S$11.60' },
    { name: 'Spotify Premium', meta: 'Subscription · 28 Nov', amt: '−S$10.98' },
  ];
  const RECENT = ['grab', 'netflix', 'salary'];
  const CREEPY = [
    'You searched “loan” 4 times this week',
    'Your bar spending is up 40% this month',
    'Still paying for that gym?',
  ];

  /* ------------------------------------------------------------------------
     DOM
     ------------------------------------------------------------------------ */
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const stage = $('stage'), world = $('world'), device = $('device'), sb = $('sb');
  const field = $('field'), input = $('q'), caret = $('caret'), row = field.parentElement;
  const pop = $('pop'), popHead = $('popHead'), list = $('list'), popMsg = $('popMsg'), status = $('status');
  const hud = $('hud'), menu = $('menu'), menuBtn = $('menuBtn');
  const notes = $('notes'), toast = $('toast');
  const thoughtEls = {};
  document.querySelectorAll('.thought').forEach((p) => { thoughtEls[p.dataset.at] = p; });

  const total = BEATS.length;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const EXTRAS = ['promo', 'upgrade', 'legal', 'filters', 'ai', 'filter-btn'];

  let current = 0;          // beat shown, 1-based
  let shown = null;         // the component state on screen
  let live = null;          // pop mode while the viewer types for real
  let timers = [];          // typing / replay timeouts
  let measureCtx;           // canvas used to measure text widths
  let soundOn = false;

  /* ------------------------------------------------------------------------
     STATE: fold beats 1..n into one state. Pure, so any beat can be a deep link.
     ------------------------------------------------------------------------ */
  function stateAt(n) {
    const s = JSON.parse(JSON.stringify(INITIAL));
    let th = { above: [], below: [], center: [], last: 'below' };
    for (let i = 0; i < n; i++) {
      const b = BEATS[i];
      if (b.set) Object.assign(s, JSON.parse(JSON.stringify(b.set)));
      if (b.zoom) s.camera = Object.assign({ by: 1.5 }, b.zoom);
      if ('say' in b) th = addThoughts(th, b);
    }
    return { s, th };
  }

  function addThoughts(th, b) {
    if (!b.say) return { above: [], below: [], center: [], last: 'below' };
    const items = Array.isArray(b.say) ? b.say : [b.say];
    let t = { above: th.above.slice(), below: th.below.slice(), center: th.center.slice(), last: th.last };
    items.forEach((raw, i) => {
      const add = raw.charAt(0) === '+';
      let text = add ? raw.slice(1) : raw;
      const br = text.charAt(0) === '\n';
      if (br) text = text.slice(1);
      if (!add && i === 0) t = { above: [], below: [], center: [], last: b.at || 'below' };
      const at = add ? t.last : (b.at || 'below');
      t[at].push({ text, br });
      t.last = at;
    });
    return t;
  }

  /* ------------------------------------------------------------------------
     APPLY: put a state on the component (classes, attributes, content)
     ------------------------------------------------------------------------ */
  function apply(s, value) {
    stage.dataset.radius = s.radius;
    stage.dataset.icon = s.icon;
    stage.dataset.shadow = s.shadow;
    stage.dataset.font = s.font;
    stage.dataset.device = s.device;
    const flags = { 'is-frame': s.frame, 'has-label': s.label, 'has-btn': !!s.button, 'has-highlight': s.highlight,
      'has-keyboard': s.keyboard, 'has-cancel': s.cancel, 'has-focus': s.focus, 'has-ring': s.ring,
      'has-kbd': s.kbd, 'has-clear': s.clear, 'is-end': s.end };
    Object.keys(flags).forEach((k) => stage.classList.toggle(k, !!flags[k]));
    EXTRAS.forEach((x) => stage.classList.toggle('with-' + x, s.extras.indexOf(x) > -1));
    if (s.button) $('btnText').textContent = s.button;
    input.placeholder = s.placeholder;
    input.value = value == null ? s.value : value;
    $('clear').tabIndex = s.clear ? 0 : -1;
    $('cancel').tabIndex = s.cancel ? 0 : -1;
    renderPop(s);
  }

  function matches(q) {
    const n = q.trim().toLowerCase();
    return n ? TX.filter((t) => t.name.toLowerCase().indexOf(n) > -1) : [];
  }

  // Text with the match wrapped in <mark>, built from nodes (never innerHTML)
  function marked(text, q) {
    const f = document.createDocumentFragment();
    const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
    if (i < 0) { f.append(text); return f; }
    const m = document.createElement('mark');
    m.textContent = text.slice(i, i + q.length);
    f.append(text.slice(0, i), m, text.slice(i + q.length));
    return f;
  }

  // 'a *word* here' → text with <b class="stress">word</b>, built from nodes
  function stressed(node, text) {
    text.split(/(\*[^*]+\*)/).forEach((part) => {
      if (/^\*[^*]+\*$/.test(part)) node.append(el('b', 'stress', part.slice(1, -1)));
      else if (part) node.append(part);
    });
    return node;
  }

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function option(o, i, active) {
    const li = el('li', 'opt' + (o.cls ? ' ' + o.cls : '') + (i === active ? ' is-active' : ''));
    li.id = 'opt-' + i;
    li.setAttribute('role', 'option');
    li.setAttribute('aria-selected', String(i === active));
    li.append(el('span', 'opt-ava', o.ava));
    const body = el('span', 'opt-body');
    const name = el('span', 'opt-name');
    name.append(o.q ? marked(o.name, o.q) : o.name);
    body.append(name);
    if (o.meta) body.append(el('span', 'opt-meta', o.meta));
    li.append(body);
    if (o.amt) li.append(el('span', 'opt-amt' + (o.amt.charAt(0) === '+' ? ' is-plus' : ''), o.amt));
    li.addEventListener('mousedown', (e) => e.preventDefault());
    li.addEventListener('click', () => pick(o.pickValue || o.name));
    return li;
  }

  function renderPop(s) {
    const q = input.value.trim();
    const mode = live || s.pop;
    const max = s.device === 'phone' ? 4 : 5;
    let head = '', msg = null, plain = false, opts = [];

    if (mode === 'results') {
      opts = matches(q).slice(0, max).map((t) => ({ name: t.name, meta: t.meta, amt: t.amt, ava: t.name.charAt(0), q }));
      if (s.extras.indexOf('ai-row') > -1 && q) opts.push({ name: 'Ask AI about “' + q + '”', ava: '✦', cls: 'is-ai', pickValue: q });
    } else if (mode === 'recent') {
      head = 'Recent';
      opts = RECENT.map((r) => ({ name: r, ava: '↺', pickValue: r }));
    } else if (mode === 'creepy') {
      head = 'Suggested for you';
      opts = CREEPY.map((c) => ({ name: c, ava: '!', cls: 'is-creepy' }));
    } else if (mode === 'fuzzy') {
      head = 'Showing results for “grab”';
      opts = matches('grab').slice(0, max).map((t) => ({ name: t.name, meta: t.meta, amt: t.amt, ava: 'G', q: 'grab' }));
    } else if (mode === 'none') {
      msg = [null, 'No results.']; plain = true;
    } else if (mode === 'didyoumean') {
      msg = ['No results for “' + q + '”.', 'Did you mean '];
    } else if (mode === 'empty') {
      msg = ['No matches for “' + q + '”', 'Try a merchant name, like Grab, or an amount.'];
    }

    const active = s.highlight && opts.length ? Math.min(s.active, opts.length - 1) : -1;
    list.replaceChildren(...opts.map((o, i) => option(o, i, active)));
    popHead.textContent = head;
    popHead.classList.toggle('is-on', !!head);
    popMsg.replaceChildren();
    popMsg.classList.toggle('is-on', !!msg);
    popMsg.classList.toggle('is-plain', plain);
    if (msg) {
      if (msg[0]) popMsg.append(el('strong', '', msg[0]));
      const span = el('span', '', msg[1]);
      if (mode === 'didyoumean') { span.append(el('span', 'dym', 'grab'), '?'); }
      popMsg.append(span);
    }

    const open = !!mode && (opts.length > 0 || !!msg);
    sb.classList.toggle('is-open', open);
    sb.classList.toggle('has-value', input.value.length > 0);
    input.setAttribute('aria-expanded', String(open));
    if (open && active > -1) input.setAttribute('aria-activedescendant', 'opt-' + active);
    else input.removeAttribute('aria-activedescendant');
    const say = !open ? '' : opts.length ? opts.length + (opts.length === 1 ? ' suggestion' : ' suggestions') : 'No results';
    if (status.textContent !== say) status.textContent = say;
  }

  /* ------------------------------------------------------------------------
     CAMERA + THOUGHT PLACEMENT (measured on the final layout)
     ------------------------------------------------------------------------ */
  function rectIn(e) {  // position inside the world, ignoring transforms
    let x = 0, y = 0, n = e;
    while (n && n !== world) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    return { x, y, w: e.offsetWidth, h: e.offsetHeight };
  }
  function union(a, b) {
    const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y);
    return { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: Math.max(a.y + a.h, b.y + b.h) - y };
  }
  function contentRect(s) {  // what the camera frames and thoughts hug
    if (s.device === 'phone') return rectIn(device);
    let r = rectIn(sb);
    if (sb.classList.contains('is-open')) r = union(r, rectIn(pop));
    return r;
  }

  function camera(s) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const pad = vw < 640 ? 16 : 40;
    const on = s.camera.on, by = s.camera.by || 1;
    const f = rectIn(field);
    let k, fx, fy, px, py;
    if (on === 'left' || on === 'right') {
      k = Math.min(by, 4);
      fx = on === 'left' ? f.x : f.x + f.w;
      fy = f.y + f.h / 2;
      px = on === 'left' ? Math.max(pad, vw * 0.18) : Math.min(vw - pad, vw * 0.82);
      py = vh * 0.5;
    } else {
      const c = contentRect(s);
      const room = s.device === 'phone' ? 200 : 240;   // space kept for thoughts above and below
      k = Math.min(by, (vw - 2 * pad) / c.w, Math.max(0.4, (vh - room) / c.h));
      fx = f.x + f.w / 2;
      if (!s.frame) {   // no box yet: centre on the words, not the empty field
        measureCtx = measureCtx || document.createElement('canvas').getContext('2d');
        const cs = getComputedStyle(input);
        measureCtx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
        fx = f.x + input.offsetLeft + measureCtx.measureText(s.value).width / 2;
      }
      fy = c.y + c.h / 2;
      px = vw / 2;
      py = vh / 2;
    }
    return { k, tx: px - fx * k, ty: py - fy * k };
  }

  function toScreen(r, cam) {
    return { left: r.x * cam.k + cam.tx, top: r.y * cam.k + cam.ty, right: (r.x + r.w) * cam.k + cam.tx, bottom: (r.y + r.h) * cam.k + cam.ty };
  }

  function placeThoughts(th, s, cam, animate) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const box = toScreen(contentRect(s), cam);
    const fieldBox = toScreen(rectIn(field), cam);
    const gap = 18;
    const moves = [];
    ['above', 'below', 'center'].forEach((at) => {
      const p = thoughtEls[at];
      const items = th[at];
      // Reuse spans that did not change, so only the new words animate in
      const kids = [...p.querySelectorAll('span')];
      items.forEach((it, i) => {
        const k = kids[i];
        if (k && k.dataset.text === it.text) { k.classList.remove('is-new'); return; }
        kids.slice(i).forEach((x) => { const prev = x.previousSibling; if (prev && prev.nodeName === 'BR') prev.remove(); x.remove(); });
        kids.length = i;
        if (it.br && i > 0) p.append(document.createElement('br'));
        else if (i > 0) p.append(' ');
        const sp = el('span', animate ? 'is-new' : '');
        stressed(sp, it.text);
        sp.dataset.text = it.text;
        p.append(sp);
        kids.push(sp);
      });
      kids.slice(items.length).forEach((x) => x.remove());
      if (!items.length) p.textContent = '';
      p.querySelectorAll('span').forEach((x, i, all) => x.classList.toggle('is-last', i === all.length - 1));
      if (!items.length) { moves.push([p, null]); return; }

      const w = p.offsetWidth, h = p.offsetHeight;
      let x, y;
      if (at === 'center') { x = (vw - w) / 2; y = (vh - h) / 2; }
      else {
        x = s.camera.on === 'right' ? fieldBox.right - w - 12 : Math.max(box.left, fieldBox.left) + (s.frame ? 4 : 0);
        x = Math.min(Math.max(16, x), vw - w - 16);
        y = at === 'above' ? box.top - gap - h : box.bottom + gap;
        if (s.camera.on === 'left' || s.camera.on === 'right') y = at === 'above' ? toScreen(rectIn(sb), cam).top - gap - h : fieldBox.bottom + gap;
        y = Math.min(Math.max(16, y), vh - h - 16);
      }
      moves.push([p, Math.round(x) + 'px ' + Math.round(y) + 'px']);
    });
    // Commit later, once transitions are back on, so the thoughts glide
    return () => moves.forEach(([p, t]) => {
      p.classList.toggle('is-on', !!t);
      if (!t) return;
      if (!p.style.translate || !animate) { p.style.transition = 'none'; p.style.translate = t; void p.offsetWidth; p.style.transition = ''; }
      else p.style.translate = t;
    });
  }

  /* ------------------------------------------------------------------------
     RENDER A BEAT
     ------------------------------------------------------------------------ */
  function render(n, opts) {
    opts = opts || {};
    stopTimers();
    live = null;
    const prev = current;
    current = n;
    const beat = BEATS[n - 1];
    const { s, th } = stateAt(n);
    const animate = !!opts.animate && !reduce.matches;
    const forward = n === prev + 1 || (opts.intro && n === 1);
    const typing = animate && forward && beat.type;
    const fromValue = typing ? (shown ? input.value : '') : null;

    // 1. Measure the final layout with transitions off
    root.classList.add('measuring');
    apply(s, s.value);
    const cam = camera(s);
    const commit = placeThoughts(th, s, cam, animate);
    // 2. Go back to what was on screen, then let CSS animate to the new state
    if (animate && shown) {
      apply(shown, input.dataset.shownValue);
      void root.offsetWidth;
      root.classList.remove('measuring');
      void root.offsetWidth;
      apply(s, typing ? fromValue : s.value);
    } else {
      void root.offsetWidth;
      root.classList.remove('measuring');
      if (typing) apply(s, fromValue);
    }
    world.style.transform = 'translate(' + cam.tx + 'px,' + cam.ty + 'px) scale(' + cam.k + ')';
    commit();
    shown = s;
    input.dataset.shownValue = s.value;

    if (typing) typeTo(fromValue, s.value, s);
    if (beat.shake && animate) shake();
    if (beat.replay && animate && forward) replay(s);
    chrome(n);
  }

  function chrome(n) {
    const m = BEATS[n - 1].m;
    $('counter').textContent = n + ' / ' + total;
    $('prevBtn').disabled = n === 1;
    $('nextBtn').disabled = n === total;
    $('notesMoment').textContent = m + '. ' + MOMENTS[m - 1].title;
    $('notesText').textContent = MOMENTS[m - 1].note;
    const say = BEATS[n - 1].say;
    const line = say ? (Array.isArray(say) ? say : [say]).map((t) => t.replace(/^\+\n?/, '')).join(' ') : '(pause)';
    stressed($('notesSay').replaceChildren() || $('notesSay'), line);
    menu.querySelectorAll('.menu-item').forEach((b, i) => {
      if (i === m - 1) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    document.title = MOMENTS[m - 1].title + ' · The life of a search bar';
  }

  /* ------------------------------------------------------------------------
     LITTLE PERFORMANCES: typing, shake, replay, sound
     ------------------------------------------------------------------------ */
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function stopTimers() { timers.forEach(clearTimeout); timers = []; caret.classList.remove('is-on'); }

  function moveCaret() {
    measureCtx = measureCtx || document.createElement('canvas').getContext('2d');
    const cs = getComputedStyle(input);
    measureCtx.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
    const w = Math.min(measureCtx.measureText(input.value).width, input.offsetWidth - 2);
    caret.style.left = (input.offsetLeft + w + 1) + 'px';
  }

  function typeTo(from, to, s) {
    let v = from || '';
    let t = 260;
    caret.classList.add('is-on');
    moveCaret();
    const step = (next) => {
      later(() => {
        v = next;
        input.value = v;
        if (s.pop === 'results') renderPop(s);
        else { sb.classList.toggle('has-value', v.length > 0); }
        moveCaret();
        tick();
      }, t);
    };
    while (v && to.indexOf(v) !== 0) { v = v.slice(0, -1); t += 35; step(v); }
    for (let i = v.length; i < to.length; i++) { t += 55 + Math.random() * 55; step(to.slice(0, i + 1)); }
    later(() => { input.value = to; renderPop(s); moveCaret(); }, t + 20);
    later(() => caret.classList.remove('is-on'), t + 1600);
  }

  function shake() {
    row.classList.remove('is-shaking');
    void row.offsetWidth;
    row.classList.add('is-shaking');
    thud();
    later(() => row.classList.remove('is-shaking'), 500);
  }

  function replay(finalState) {
    REPLAY.forEach((b, i) => {
      later(() => {
        const st = stateAt(b).s;
        st.value = ''; st.pop = null; st.camera = finalState.camera; st.device = 'desktop';
        apply(st, '');
      }, 150 + i * 330);
    });
    later(() => apply(finalState), 150 + REPLAY.length * 330);
  }

  let audio;
  function beep(freq, dur, vol, type) {
    if (!soundOn) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = type || 'square';
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
      o.connect(g).connect(audio.destination);
      o.start(); o.stop(audio.currentTime + dur);
    } catch (e) { /* no audio, no problem */ }
  }
  function tick() { beep(1800 + Math.random() * 600, 0.025, 0.03); }
  function thud() { beep(90, 0.22, 0.25, 'sine'); }

  /* ------------------------------------------------------------------------
     THE LIVE COMPONENT: the viewer can type and use it at any beat
     ------------------------------------------------------------------------ */
  function pick(value) {
    input.value = value;
    live = null;
    sb.classList.remove('is-open');
    input.setAttribute('aria-expanded', 'false');
    sb.classList.toggle('has-value', true);
  }

  input.addEventListener('input', () => {
    stopTimers();
    if (shown && shown.pop) live = input.value.trim() ? (matches(input.value).length ? 'results' : 'empty') : (shown.pop === 'creepy' ? 'creepy' : 'recent');
    renderPop(shown || INITIAL);
  });

  input.addEventListener('keydown', (e) => {
    const s = shown || INITIAL;
    const opts = list.querySelectorAll('.opt');
    if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && s.highlight && opts.length) {
      e.preventDefault();
      const d = e.key === 'ArrowDown' ? 1 : -1;
      s.active = s.active < 0 ? (d > 0 ? 0 : opts.length - 1) : (s.active + d + opts.length) % opts.length;
      renderPop(s);
    } else if (e.key === 'Enter' && s.highlight && s.active > -1 && opts[s.active]) {
      e.preventDefault();
      opts[s.active].click();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      if (sb.classList.contains('is-open')) { sb.classList.remove('is-open'); input.setAttribute('aria-expanded', 'false'); }
      else if (input.value) { input.value = ''; renderPop(s); }
      else input.blur();   // hand the keyboard back to the talk
    }
  });

  $('clear').addEventListener('click', () => { input.value = ''; live = null; renderPop(shown || INITIAL); input.focus(); });
  $('cancel').addEventListener('click', () => { input.value = ''; renderPop(shown || INITIAL); input.blur(); });

  /* ------------------------------------------------------------------------
     ROUTING: #1 … #80
     ------------------------------------------------------------------------ */
  function parseHash() {
    const m = /^#(\d+)$/.exec(location.hash);
    const n = m ? parseInt(m[1], 10) : NaN;
    return n >= 1 && n <= total ? n : null;
  }
  function go(n) {
    const t = Math.min(Math.max(n, 1), total);
    if (t === current) return;
    location.hash = '#' + t;            // a history entry, so back/forward work
    render(t, { animate: true });       // render now, so fast presses never skip
  }
  window.addEventListener('hashchange', () => {
    const n = parseHash();
    if (n === null) { history.replaceState(null, '', '#1'); render(1, { animate: true }); }
    else if (n !== current) render(n, { animate: true });
  });

  /* ------------------------------------------------------------------------
     CHROME: menu, notes, focus mode, sound, reveal on pointer
     ------------------------------------------------------------------------ */
  MOMENTS.forEach((mo, i) => {
    const li = el('li'); li.setAttribute('role', 'none');
    const b = el('button', 'menu-item'); b.type = 'button'; b.tabIndex = -1;
    b.setAttribute('role', 'menuitem');
    b.append(el('span', 'menu-num', String(i + 1)), mo.title);
    b.addEventListener('click', () => {
      closeMenu(true);
      go(BEATS.findIndex((x) => x.m === i + 1) + 1);
    });
    li.append(b); menu.append(li);
  });
  const items = () => [...menu.querySelectorAll('.menu-item')];
  function openMenu() {
    menu.hidden = false; menuBtn.setAttribute('aria-expanded', 'true');
    const all = items(); (all[BEATS[current - 1].m - 1] || all[0]).focus();
  }
  function closeMenu(back) {
    if (menu.hidden) return;
    menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false');
    if (back) menuBtn.focus();
  }
  menuBtn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu(false)));
  menu.addEventListener('keydown', (e) => {
    const all = items(), i = all.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); all[(i + 1) % all.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); all[(i - 1 + all.length) % all.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); all[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); all[all.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); }
    else if (e.key === 'Tab') closeMenu(false);
  });
  document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !e.target.closest('.chapters')) closeMenu(false); });

  function toggleNotes(force) {
    const on = typeof force === 'boolean' ? force : notes.hidden;
    notes.hidden = !on;
    $('notesBtn').setAttribute('aria-pressed', String(on));
  }
  function toggleFocus() {
    const on = !document.body.classList.contains('is-focus');
    document.body.classList.toggle('is-focus', on);
    $('focusBtn').setAttribute('aria-pressed', String(on));
    if (on) { closeMenu(false); if (document.activeElement.closest('.chrome')) document.activeElement.blur(); }
    showToast(on ? 'Focus mode · F to exit' : 'Controls back');
  }
  function toggleSound() {
    soundOn = !soundOn;
    $('soundBtn').setAttribute('aria-pressed', String(soundOn));
    showToast(soundOn ? 'Sound on' : 'Sound off');
  }
  let toastT;
  function showToast(t) {
    toast.textContent = t; toast.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('is-on'), 1300);
  }

  $('prevBtn').addEventListener('click', () => go(current - 1));
  $('nextBtn').addEventListener('click', () => go(current + 1));
  $('notesBtn').addEventListener('click', () => toggleNotes());
  $('soundBtn').addEventListener('click', toggleSound);
  $('focusBtn').addEventListener('click', toggleFocus);

  // The controls appear when the pointer nears the bottom, then fade away
  let hideT;
  function reveal() {
    hud.classList.add('is-shown');
    clearTimeout(hideT);
    hideT = setTimeout(() => { if (!hud.matches(':hover') && menu.hidden) hud.classList.remove('is-shown'); }, 2200);
  }
  document.addEventListener('pointermove', (e) => { if (e.clientY > window.innerHeight - 130) reveal(); });
  hud.addEventListener('pointerleave', reveal);

  /* ------------------------------------------------------------------------
     KEYBOARD: never steals keys while typing, in a menu, or in the component
     ------------------------------------------------------------------------ */
  function busy(e) {
    if (!e || e === document.body) return false;
    if (e.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) return true;
    return !!e.closest('[role="menu"], [role="listbox"], [role="combobox"], [contenteditable], .sb');
  }
  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const a = document.activeElement;
    if (busy(a)) return;
    const onButton = a && a.closest('button, a');
    const k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); go(current + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(current - 1); }
    else if (k === ' ') { if (onButton) return; e.preventDefault(); go(e.shiftKey ? current - 1 : current + 1); }
    else if (k === 'Home') { e.preventDefault(); go(1); }
    else if (k === 'End') { e.preventDefault(); go(total); }
    else if (k === 'n' || k === 'N') toggleNotes();
    else if (k === 'f' || k === 'F') toggleFocus();
    else if (k === 's' || k === 'S') toggleSound();
    else if (k === '/' && shown && shown.kbd) { e.preventDefault(); input.focus(); }
    else if (k === 'Escape') toggleNotes(false);
  });

  /* ------------------------------------------------------------------------
     KEYBOARD ON THE PHONE (decoration)
     ------------------------------------------------------------------------ */
  ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].forEach((r) => {
    const d = el('div', 'kb-row');
    r.split('').forEach((c) => d.append(el('span', '', c)));
    $('kb').append(d);
  });
  const sp = el('div', 'kb-row'); sp.append(el('span', 'kb-space', 'space')); $('kb').append(sp);

  /* ------------------------------------------------------------------------
     START
     ------------------------------------------------------------------------ */
  window.addEventListener('resize', () => {
    if (!current) return;
    const { s, th } = stateAt(current);
    root.classList.add('measuring');
    const cam = camera(s);
    world.style.transform = 'translate(' + cam.tx + 'px,' + cam.ty + 'px) scale(' + cam.k + ')';
    const commit = placeThoughts(th, s, cam, false);
    void root.offsetWidth;
    root.classList.remove('measuring');
    commit();
  });

  const first = parseHash();
  if (first === null) history.replaceState(null, '', '#1');
  render(first || 1, { animate: false });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    root.classList.remove('no-anim');
    if ((first || 1) === 1 && !reduce.matches) {   // the title types itself on a fresh start
      current = 0; shown = null;
      input.value = '';
      render(1, { animate: true, intro: true });
      showToast('→ to begin · move to the bottom for controls');
    }
  }));
})();
