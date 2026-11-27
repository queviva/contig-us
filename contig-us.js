const log = console.log; // !!! DEBUGG !!! //

const stateString = `
  US,The United States,360,190,40 15 385 15 385 10 391 10 391 15 457 33 423 56.5 448 56.5 476 37 476 48 490.5 56.6 521.5 56.6 525.5 68 514 68 514 74 511 68 485 68 476 95 488 080 478 110 478 143 490 143 493 138 493 96 509 74 527.75 74 535.5 95 524.25 110.5 528 114 537.5 101 546 124 532 143 546 150 590 119.6 590 102 604 107 622 107 622 88 646 71 661 71 703 71 714 27 733 27 733 61 743 71 707 107 714 114 708 120 723 135 729 129 724 124 720 128 724 124 729 129 723 135 713 145 708 140 708 154 667 154 661 160 681 160 680 161 660 161 661 160 656.5 155.5 650.5 161.5 656.5 167.5 656.5 187.5 642.5 187.5 634 179 634 190 640 196 631 207 620 198 620 183 618 186 618 197 609 197 609 197 622 207.5 614 218 624 226 624 226 617 235 630 235 623 244 616 244 616 250 602 269 590 269 555 315 575 370 575 394 560 394 540 354 540 334 523 324 506 330 506 320 453 320 447 317 444 323 455 323 455 330 467 336 465 340 455 335 433 335 433 330 402 330 402 330 357 356 357 382 325 364.5 304 330 296 330 296 348.3 263 330 244.5 299 222 299 222 305 183 305 141 288 103 288 103 282 77 259 66 259 66 248 34 218.5 34 204 23 193 23 140 29 70 29 70 17 29 42 29 38 50 41.5 50 46 28|
  WA,Washington,70,45,40 15 113 15 113 70 45 76 29 70 17 29 42 29 38 50 41.5 50 46 28|
  OR,Oregon,70,107,29 70 45 76 113 70 120 77 107 93 113 98 113 140 23 140|
  CA,California,70,220,23 140 75 140 75 190 148 257 141 288 103 288 103 282 77 259 66 259 66 248 34 218.5 34 204 23 193|
  NV,Nevada,113,185,75 140 150 140 150 233 142 233 142 251.4 75 190|
  ID,Idaho,146,110,113 15 126 15 126 37 145 66 149 66 149 79 154 79 169.6 103 187 91 187 140 113 140 113 98 107 93 120 77 113 70|
  UT,Utah,181,186,150 140 187 140 187 156 212 156 212 220 150 220|
  AZ,Arizona,180,257,150 220 212 220 212 305 183 305 141 288 148 257 142 251.4 142 233 150 233|
  NM,New Mexico,249,257,212 220 286 220 286 229 286 229 286 296 243 296 244.5 299 222 299 222 305 212 305|
  CO,Colorado,255,189,212 156 300 156 300 220 212 220|
  WY,Wyoming,230,122,187 88 275 88 275 156 187 156|
  MT,Montana,205,50,126 15 275 15 275 88 187 88 187 92 169.6 103 154 79 149 79 149 66 145 66 126 37|
  ND,North Dakota,318,43,275 15 362 15 369 71 275 71|
  SD,South Dakota,320,97,275 71 369 71 363 80 367 83 367 128 342 122 275 122|
  NE,Nebraska,325,147,275 122 342 122 367 128 385 172 300 172 300 156 275 156|
  KS,Kansas,342,196,300 172 385 172 391 186 391 220 300 220|
  OK,Oklahoma,356,245,286 220 391 220 391 270 348 270 325 257 325 229 286 229|
  TX,Texas,333,310,286 229 325 229 325 257 348 270 398 270 398 297 402 300 402 330 357 356 357 382 325 364.5 304 330 296 330 296 348.3 263 330 243 296 286 296|
  LA,Louisiana,416,300,398 280 435 280 435 290 424.25 310 453 310 453 320 447 317 444 323 455 323 455 330 467 336 465 340 455 335 433 335 433 330 402 330 402 300 398 297|
  AR,Arkansas,416,253,391 227 447 227 442 237 452 237 435 271 435 280 398 280 398 270 391 270|
  MO,Missouri,415,197,381.4 163 428 162 432 166 432 177 462 217 452 237 442 237 447 227 391 227 391 186|
  IA,Iowa,405,137,367 114 432 114 432 120 448 140 432 166 428 162 381.4 163 367 128|
  MN,Minnesota,392,60,362 15 385 15 385 10 391 10 391 15 457 33 415 62 415 92 432 108 432 114 367 114 367 83 363 80 369 71|
  WI,Wisconsin,448,92,415 62 423 56.5 448 56.5 476 75 476 95 488 80 478 110 478 130 440 130 432 120 432 114 432 108 415 92|
  MI,Michigan,514,120,448 56.5 476 37 476 48 490.5 56.6 521.5 56.6 525.5 68 514 68 514 74 527.75 74 535.5 95 524.25 110.5 528 114 537.5 101 546 124 532 143 490 143 493 138 493 96 509 74 514 74 511 68 485 68 476 95 476 75|
  OH,Ohio,540,170,515 143 532 143 546 150 568 135 568 162 564 178 542 198 515 190|
  IN,Indiana,498,170,478 143 515 143 515 190 478 208|
  IL,Illinois,458,174,440 130 478 130 478 217 462 217 432 177 432 166 448 140|
  KY,Kentucky,514,211,462 217 478 217 478 208 515 190 542 198 549 212 535 226 475 226 474 229 456 229|
  TN,Tennesee,497,238,456 229 474 229 475 226 545 226 526 250 445.5 250|
  MS,Mississippi,453,282,445.5 250 472 250 469 320 453 320 453 310 424.25 310 435 290 435 271|
  AL,Alabama,489,282,472 250 504 250 512.3 310 480 310 480 320 469 320|
  FL,Florida,556,358,480 310 512.3 310 513 315 549 315 549 310 559 310 555 315 575 370 575 394 560 394 540 354 540 334 523 324 506 330 506 320 480 320|
  GA,Georgia,529,282,504 250 539 250 535 255 567.5 298 559 310 549 310 549 315 513 315|
  SC,South Carolina,564,268,535 255 542 246 559 246 562 250 576 250 590 269 567.5 298|
  NC,North Carlina,588,242,545 226 624 226 617 235 630 235 623 244 616 244 616 250 602 269 590 269 576 250 562 250 559 246 542 246 539 250 526 250|
  VA,Virginia,590,212,535 226 549 212 551.5 217 564 217 579 197 579 202 597.5 182 602.5 186 605 183 614 190.5 609 197 622 207.5 614 218 624 226|
  WV,West Virginia,564,196,542 198 564 178 568 162 568 178 581 178 581 184 599 178 605 183 602.5 186 597.5 182 579 202 579 197 564 217 551.5 217|
  DC,Columbia,634,218,608 181 l8 8 l -8 8 l -8 -8|
  MD,Maryland,640,208,581 178 626 178 626 196 640 196 631 207 620 198 620 183 618 186 618 197 609 197 614 190.5 599 178 581 184|
  DE,Delaware,650,198,626 178 A 4 4 0 0 1 634 178 L 634 190 640 196 626 196|
  PA,Pennsylvania,605,157,568 135 580 126.6 580 133 634 133 645.5 144.5 634 156 645.5 167.5 634 179 A 4 4 0 0 0 626 178 L 568 178|
  NJ,New Jersey,647,180,634 156 645.5 144.5 656.5 155.5 650.5 161.5 656.5 167.5 656.5 187.5 642.5 187.5 634 179 645.5 167.5|
  NY,New York,628,118,580 126.6 590 119.6 590 102 604 107 622 107 622 88 646 71 661 71 661 160 681 160 680 161 660 161 661 160 634 133 580 133|
  CT,Connecticut,673,145,661 134 686 134 686 154 667 154 661 160 z|
  RI,Rhode Island,696,145,686 134 703 134 708 139 708 154 686 154|
  MA,Massachussets,685,123,661 111 703 111 707 107 714 114 708 120 723 135 729 129 724 124 720 128 724 124 729 129 723 135 713 145 702 134 661 134|
  VT,Vermont,672,82,661 71 687 71 677 111 661 111|
  NH,New Hampshire,692,104,687 71 703 71 703 111 677 111|
  ME,Maine,716,75,703 71 714 27 733 27 733 61 743 71 703 111|
  AK,Alaska,86,334,70 290 l 40 20 l -1 57 l 9 9 l 2 -2 l 10 10 l -4 4 l -20 -20 l -42 0 a 60 60 0 0 1 -40 22 a 50 50 0 0 0 30 -16 l -18 -18 l 20 -20 l 12 0 l -4 -4 l -20 0 l -8 -8 l 10 -10 l 16 8 l 4 -4 l -16 -8|
  HI,Hawai'i,210,360,230 350 l 8 8 l -8 8 l -2 -2 l 2 -2 l -4 -4 l 4 -4 z m -12 -4 h 4 v 4 h -4 z m -12 -4 h 3 v 3 h -3 z m -14 -5 h 3 v 3 h -3    
`
// const stateString = list of svg path data
  .split("|")
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => line.split(","));

const tagName =
  [...document.scripts]
    .find((s) => s.type === "module" && s.src === import.meta.url)
    ?.getAttribute("tag") || "contig-us";

const makeTag = (vals) => {
  let [tag, atts] = Object.entries(vals)[0];
  tag = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, val] of Object.entries(atts)) {
    key.startsWith("--") ? tag.style.setProperty(key, val) : tag.setAttribute(key, val);
  }
  return tag;
};

const dispatch = (obj, event, state) => {
  obj.dispatchEvent(
    new CustomEvent(`${tagName}-${event}`, { detail: state, bubbles: true, composed: true }),
  );
};

class State {
  constructor({ id, name, x, y, d }) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
    this.d = d;
    this.caps = Object.create(null);

    this.group = makeTag({
      g: {
        [`data-${tagName}-group`]: id,
        style: `transform-origin: ${x}px ${y}px;`,
      },
    });

    this.shape = makeTag({
      path: {
        [`data-${tagName}-shape`]: id,
        d: `M${d}Z`,
        style: `transform-origin: ${x}px ${y}px;`,
      },
    });

    this.fob = makeTag({
      foreignObject: {
        "pointer-events": "none",
        "user-select": "none",
        x: x - 5,
        y: y - 5,
        width: 10,
        height: 10,
        style: `
            overflow: visible;
            user-select: none;
          `,
      },
    });

    this.caption = document.createElement("div");
    this.caption.setAttribute(`data-${tagName}-caption`, id);
    this.caption.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      overflow: visible;
      width: 10px;
      height: 10px;
      transform-origin: ${x}px ${y}px;
    `;

    this.fob.append(this.caption);
    this.group.append(this.shape, this.fob);
  }
  getCaption(capName) {
    return this.caps[capName]?.textContent;
  }
}

class ContigUS extends HTMLElement {
  static get observedAttributes() {
    return ["show-states"];
  }

  #svg;
  #holder;
  #allStates = new Map();
  #stateList;

  // svg z-index hakc
  #zTop;
  #isAppending = false;

  #eventHandler = (e) => {
    const attr = `data-${tagName}-group`;
    const group = e.target.closest(`[${attr}]`);
    const state = group && this.#allStates.get(group.getAttribute(attr));

    if (!state) return;

    if (e.type === "click") {
      dispatch(group, "click", state);
    } else if (e.type === "pointerenter") {
      if (this.#zTop !== group) {
        this.#zTop = group;
        if (group.parentNode === this.#holder) {
          this.#isAppending = true;
          this.#holder.appendChild(group);
          queueMicrotask(() => (this.#isAppending = false));
        }
        dispatch(group, "enter", state);
      }
    } else if (e.type === "pointerleave") {
      if (this.#isAppending) return;
      if (this.#zTop === group) {
        this.#zTop = null;
        dispatch(group, "leave", state);
      }
    }
  };

  constructor() {
    super();
    for (const [id, name, x, y, d] of stateString) {
      const state = new State({ id, name, x, y, d });
      this.#allStates.set(id, state);
      this[id] = state;
    }
  }

  connectedCallback() {
    if (this.#svg) return;

    this.#svg = makeTag({
      svg: {
        viewBox: "0 0 760 400",
        preserveAspectRatio: "xMidYMid meet",
      },
    });

    this.#svg.append(...this.querySelectorAll("pattern"));

    this.#holder = makeTag({
      g: {
        [`data-${tagName}-all-states`]: this.id,
      },
    });

    this.#svg.append(this.#holder);

    if (this.hasAttribute("us-border")) {
      let zindex = "prepend";

      const atts = { fill: "none" };

      const tmp = this.getAttribute("us-border") ?? "";

      for (const token of tmp.split(/[\s,]+/).filter(Boolean)) {
        if ("top".includes(token.toLowerCase())) {
          zindex = "append";
        } else if (CSS.supports("color", token)) {
          atts.stroke ? (atts.fill = token) : (atts.stroke = token);
        } else if (CSS.supports("stroke-width", token)) {
          atts["stroke-width"] = token;
        }
      }

      for (const [key, val] of Object.entries(atts)) {
        this.US.shape.setAttribute(key, val);
      }

      this.#svg[zindex](this.US.shape);
    }

    this.showStates(this.getAttribute("show-states"));

    if (this.hasAttribute("us-caption")) {
      const cap = this.getAttribute("us-caption") ?? "";
      this.set("ID", { US: cap });
      this.#svg.append(this.US.fob);
    }

    this.#allStates.delete("US");

    if (!this.hasAttribute("no-captions")) {
      this.set("ID", (s) => s.id);
    }

    if (!this.hasAttribute("no-events")) {
      this.#svg.addEventListener("click", this.#eventHandler);
      this.forEachState((state) => {
        state.group.addEventListener("pointerenter", this.#eventHandler);
        state.group.addEventListener("pointerleave", this.#eventHandler);
      });
    }

    this.append(this.#svg);
  }

  forEachState(callback) {
    this.#allStates.forEach(callback);
    return this;
  }

  set(thing, list) {
    try {
      const key = thing.replace(/[^A-Za-z0-9_-]/g, "");
      const handler = key.startsWith("--")
        ? (s, v) =>
            v == null ? s.group.style.removeProperty(key) : s.group.style.setProperty(key, v)
        : /^(?:(?:fill|stroke)(?:-width|-opacity)?|opacity)$/.test(key)
          ? (s, v) => (v == null ? s.group.removeAttribute(key) : s.group.setAttribute(key, v))
          : /^class(list)?$/i.test(key)
            ? (s, v) => v && s.group.classList.toggle(v)
            : (s, v) => {
                let el = s.caps[key];
                if (v == null) return (el?.remove(), delete s.caps[key]);
                if (!el) {
                  el = s.caps[key] = document.createElement("div");
                  el.setAttribute(`data-${tagName}-${key}`, s.id);
                  el.style.cssText = `text-align:center;white-space:nowrap;font-size:var(--${tagName}-${key}-size);color:var(--${tagName}-${key}-color)`;
                  s.caption.append(el);
                }
                el.textContent = v;
              };

      if (list && typeof list === "object") {
        const entries = typeof list[Symbol.iterator] === "function" ? list : Object.entries(list);
        for (const [id, v] of entries) {
          const s = this[id];
          if (s) handler(s, v);
        }
      } else {
        const isFn = typeof list === "function";
        this.forEachState((s) => handler(s, isFn ? list(s) : list));
      }
    } catch (T) {
      console.error(T);
    }

    return this;
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue && name === "show-states" && this.#svg) {
      this.showStates(newValue);
    }
  }

  showStates(ids) {
    this.#stateList =
      ids == null
        ? [...this.#allStates.values()].filter((s) => !/DC|US/.test(s.id))
        : String(ids)
            .split(/[,\s]+/)
            .filter((id) => this.#allStates.has(id))
            .map((id) => this.#allStates.get(id));

    if (ids !== this.getAttribute("show-states")) {
      ids == null
        ? this.removeAttribute("show-states")
        : this.setAttribute("show-states", Array.isArray(ids) ? ids.join(" ") : ids);
    }

    this.#holder.replaceChildren(...this.#stateList.map((s) => s.group));

    const dc = this.#allStates.get("DC");
    dc.group.remove();
    if (ids == null) this.#stateList.push(dc);
    if (this.#stateList.includes(this.DC)) this.#svg.append(dc.group);

    return this;
  }
}

customElements.define(tagName, ContigUS);
