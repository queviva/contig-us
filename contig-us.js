const log = console.log; // !!! DEBUGG !!! //

// (c) AArdvark AAronson - MCMLXXXVIII

const stateData = `
  US,The United States,355,190,35 15 345 0 0 -5 6 0 0 5 66 18 -34 23.5 25 0 28 -19.5 0 11 14.5 8.6 31 0 4 11.4 -11.5 0 0 6 -3 -6 -26 0 -9 27 12 -15 -10 30 0 33 12 0 3 -5 0 -42 16 -22 18.75 0 7.75 21 -11.25 15.5 3.75 3.5 9.5 -13 8.5 23 -14 19 14 7 49 -44.4 0 -17.6 14 5 20 0 0 -17 21 -19 60 0 11 -44 19 0 0 34 10 10 -36 36 7 7 -6 6 15 15 6 -6 -5 -5 -4 4 4 -4 5 5 -6 6 -10 10 -5 -5 0 14 -42 0 -5 5 0 4 20 0 -1 1 -20 0 1 -1 -2 -2 -5 5 6 6 0 23 -14 0 -8 -8 0 14 6 6 -16 16 -9 -9 0 -14 -1 2 0 9 -16 0 10 10 -7 7 12 12 -7 7 12 0 -9 9 -6 0 0 8 -17 19 -7 0 -35 46 20 55 0 24 -15 0 -20 -40 0 -20 -17 -10 -17 6 0 -10 -53 0 -6 -3 -3 6 11 0 0 7 12 6 -2 4 -10 -5 -22 0 0 -5 -31 0 -45 26 0 26 -32 -17.5 -21 -34.5 -8 0 0 18.3 -33 -18.3 -18.5 -31 -22.5 0 0 6 -39 0 -42 -17 -38 0 0 -6 -26 -23 -11 0 0 -11 -32 -29.5 0 -14.5 -11 -11 0 -53 6 -70 -12 -41 25 0 -4 21 3.5 0 4.5 -22,173466,538|
  WA,Washington,65,45,35 15 73 0 0 55 -68 6 -16 -6 -12 -41 25 0 -4 21 3.5 0 4.5 -22,4843,12|
  OR,Oregon,65,107,24 70 16 6 68 -6 7 7 -13 16 6 5 0 42 -90 0,5856,8|
  CA,California,65,220,18 140 52 0 0 50 73 67 -7 31 -38 0 0 -6 -26 -23 -11 0 0 -11 -32 -29.5 0 -14.5 -11 -11,8786,54|
  NV,Nevada,109,183,70 140 75 0 0 93 -8 0 0 18.4 -67 -61.4,6151,6|
  ID,Idaho,141,110,108 15 13 0 0 22 19 29 4 0 0 13 5 0 15.6 24 17.4 -11 0 48 -74 0 0 -42 -6 -5 13 -16 -7 -7,5394,4|
  UT,Utah,176,186,145 140 37 0 0 16 25 0 0 64 -62 0,4560,6|
  AZ,Arizona,175,257,145 220 62 0 0 85 -29 0 -42 -17 7 -31 -6 -5.6 0 -18.4 8 0,5412,11|
  NM,New Mexico,244,257,207 220 74 0 0 9 0 0 0 67 -43 0 1.5 3 -22.5 0 0 6 -10 0,5779,5|
  CO,Colorado,250,189,207 156 88 0 0 64 -88 0,5632,10|
  WY,Wyoming,225,122,182 88 88 0 0 68 -88 0,5984,3|
  MT,Montana,200,50,121 15 149 0 0 73 -88 0 0 4 -17.4 11 -15.6 -24 -5 0 0 -13 -4 0 -19 -29,10263,4|
  ND,North Dakota,313,43,270 15 87 0 7 56 -94 0,5068,3|
  SD,South Dakota,315,97,270 71 94 0 -6 9 4 3 0 45 -25 -6 -67 0,4752,3|
  NE,Nebraska,320,147,270 122 67 0 25 6 18 44 -85 0 0 -16 -25 0,4521,5|
  KS,Kansas,339,196,295 172 85 0 6 14 0 34 -91 0,4326,6|
  OK,Oklahoma,351,245,281 220 105 0 0 50 -43 0 -23 -13 0 -28 -39 0,3502,7|
  TX,Texas,328,310,281 229 39 0 0 28 23 13 50 0 0 27 4 3 0 30 -45 26 0 26 -32 -17.5 -21 -34.5 -8 0 0 18.3 -33 -18.3 -20 -34 43 0,12350,40|
  LA,Louisiana,411,300,393 280 37 0 0 10 -10.75 20 28.75 0 0 10 -6 -3 -3 6 11 0 0 7 12 6 -2 4 -10 -5 -22 0 0 -5 -31 0 0 -30 -4 -3,2120,8|
  AR,Arkansas,411,253,386 227 56 0 -5 10 10 0 -17 34 0 9 -37 0 0 -10 -7 0,2646,6|
  MO,Missouri,410,197,376.4 163 46.6 -1 4 4 0 11 30 40 -10 20 -10 0 5 -10 -56 0 0 -41,3729,10|
  IA,Iowa,400,137,362 114 65 0 0 6 16 20 -16 26 -4 -4 -46.6 1 -14.4 -35,3282,6|
  MN,Minnesota,387,60,357 15 23 0 0 -5 6 0 0 5 66 18 -42 29 0 30 17 16 0 6 -65 0 0 -31 -4 -3 6 -9,5890,10|
  WI,Wisconsin,443,92,410 62 8 -5.5 25 0 28 18.5 0 20 12 -15 -10 30 0 20 -38 0 -8 -10 0 -6 0 -6 -17 -16,3813,10|
  MI,Michigan,509,120,443 56.5 28 -19.5 0 11 14.5 8.6 31 0 4 11.4 -11.5 0 0 6 13.75 0 7.75 21 -11.25 15.5 3.75 3.5 9.5 -13 8.5 23 -14 19 -42 0 3 -5 0 -42 16 -22 5 0 -3 -6 -26 0 -9 27 0 -20,4075,15|
  IN,Indiana,493,170,473 143 37 0 0 47 -37 18,2072,11|
  IL,Illinois,453,174,435 130 38 0 0 87 -16 0 -30 -40 0 -11 16 -26,3074,19|
  KY,Kentucky,509,211,457 217 16 0 0 -9 37 -18 27 8 7 14 -14 14 -60 0 -1 3 -18 0,2130,8|
  TN,Tennesee,492,238,451 229 18 0 1 -3 70 0 -19 24 -80.5 0,1963,11|
  MS,Mississippi,448,282,440.5 250 24.5 0 0 70 -17 0 0 -10 -28.75 0 10.75 -20 0 -19,2267,6|
  AL,Alabama,484,282,465 250 34 0 8.3 60 -32.3 0 0 10 -10 0,2389,9|
  FL,Florida,551,358,475 310 32.3 0 0.7 5 36 0 0 -5 10 0 -4 5 20 55 0 24 -15 0 -20 -40 0 -20 -17 -10 -17 6 0 -10 -26 0,2590,30|
  GA,Georgia,524,282,499 250 35 0 -4 5 32.5 43 -8.5 12 -10 0 0 5 -36 0,2840,16|
  SC,South Carolina,559,268,530 255 7 -9 17 0 3 4 14 0 14 19 -22.5 29,1553,9|
  NC,North Carolina,583,242,540 226 79 0 -7 7 12 0 -9 9 -6 0 0 8 -17 19 -7 0 -14 -19 -14 0 -3 -4 -17 0 -3 4 -13 0,2372,16|
  WV,West Virginia,559,196,537 198 22 -20 4 -16 1 0 0 12 12 0 0 10 19 -6 5 5 -3 3 -5 -5 -18.5 21 0 -5 -15 20 -12 0,1287,4|
  VA,Virginia,585,212,530 226 14 -14 2.5 5 12 0 15 -20 0 5 18.5 -21 5 5 3 -3 9 9 -5 5 10 10 -7 7 12 12,1888,13|
  DC,Columbia,628,220,598 180 9 9 -9 9 -9 -9,162,3,603.5px 188.5px|
  MD,Maryland,650,206,576 174 52 0 0 19 18 0 -16 16 -9 -9 0 -13 -1 1 0 9 -16 0 5 -5 -14 -14 -19 6,931,10,610px 192px|
  DE,Delaware,658,191,628 173 a 6 6 0 0 1 12 0 l 0 14 6 6 -18 0,330,3,634.5px 180px|
  OH,Ohio,535,170,510 143 17 0 14 7 23 -21 0 33 -1 0 -4 16 -22 20 -27 -8,2526,17|
  PA,Pennsylvania,606,149,564 129 16 -14.5 0 9 57.5 0 13.5 13.5 -12 12 11 12 -10 12 a 6 6 0 0 0 -12 0 v 1 h -64,4021,19|
  NJ,New Jersey,653,172,639 149 12 -12 10 10 -5 5 6 6 0 23 -14 0 -8 -8 10 -12,667,14|
  NY,New York,633,106,580 114.6 10 -9 0 -17.6 14 5 20 0 0 -17 21 -19 18 0 0 92 20 0 -1 1 -20 0 1 -1 -25.5 -25.5 -57.5 0,3945,28|
  CT,Connecticut,675,130,663 120 25 0 0 20 -20 0 -5 5 z,513,7|
  RI,Rhode Island,698,130,688 120 16 0 6 6 0 14 -22 0,422,4|
  MA,Massachussets,687,109,663 97 42 0 4 -4 7 7 -6 6 15 15 6 -6 -5 -5 -4 4 4 -4 5 5 -6 6 -10 10 -11 -11 -41 0,1347,11|
  VT,Vermont,673,66,663 57 26 0 -10 40 -16 0,840,3|
  NH,New Hampshire,693,88,689 57 16 0 0 40 -26 0,840,4|
  ME,Maine,721,58,705 57 11 -44 19 0 0 34 10 10 -40 40,1928,4|
  AK,Alaska,81,334,65 290 40 20 -1 57 9 9 2 -2 10 10 -4 4 -20 -20 -42 0 a 50 50 0 0 1 -40 22 a 60 60 0 0 0 30 -16 l -18 -18 20 -20 12 0 -4 -4 -20 0 -8 -8 10 -10 16 8 4 -4 -16 -8,6400,3|
  HI,Hawai'i,185,360, 215 350 20 20 -20 20 -5 -5 5 -5 -10 -10 10 -10 z m -18 -8 h 10 v 8 h -10 z m -14 -7 h 6 v 6 h -6 z m -14 -4 h 5 v 5 h -5,3894,4
`
  .split("|")
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => line.split(","));

const tagName = new URL(import.meta.url).searchParams.get("tag") || "contig-us";

const makeTag = (vals) => {
  let [tag, atts] = Object.entries(vals)[0];
  tag =
    tag === "div"
      ? document.createElement(tag)
      : document.createElementNS("http://www.w3.org/2000/svg", tag);

  for (const [key, val] of Object.entries(atts)) {
    key.startsWith("--")
      ? tag.style.setProperty(key, val)
      : tag.setAttribute(key, val);
  }

  return tag;
};

const dispatch = (obj, event, state) => {
  obj.dispatchEvent(
    new CustomEvent(`${tagName}-${event}`, {
      detail: state,
      bubbles: true,
      composed: true,
    }),
  );
};

class State {
  constructor({ id, name, x = 0, y = 0, d, area, votes, adj = null }) {
    this.id = id;
    this.name = name;
    this.x = x;
    this.y = y;
    this.d = d;
    this.area = area;
    this.votes = votes;
    this.adj = adj;
    this.caps = Object.create(null);

    this.group = makeTag({
      g: {
        [`data-${tagName}-group`]: id,
        [`data-${tagName}`]: id,
        style: `
          transform-box: view-box;
          transform-origin: ${adj ? adj : `${x}px ${y}px`};
        `,
      },
    });

    this.shape = makeTag({
      path: {
        [`data-${tagName}-shape`]: id,
        //d: `M${d}Z`, // asbolute paths
        d: `m${d}z`,   // relative paths
        style: `
          transform-box: view-box;
          transform-origin: ${adj ? adj : `${x}px ${y}px`};
        `,
      },
    });

    this.fob = makeTag({
      foreignObject: {
        x: x - 5,
        y: y - 5,
        width: 10,
        height: 10,
        style: `
          overflow: visible;
          user-select: none;
          transform-box: fill-box;
          transform-origin: center;
        `,
      },
    });

    this.caption = makeTag({
      div: {
        [`data-${tagName}-caption`]: id,
        ...(/HI|DC|DE|MD/.test(id) && {
          [`data-${tagName}-placement`]: "outside",
        }),
        style: `
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: visible;
          width: 10px;
          height: 10px;
          transform-box: fill-box;
          transform-origin: center;
        `,
      },
    });

    this.fob.append(this.caption);
    this.group.append(this.shape, this.fob);

  }

  getCaption(capName) {
    return this.caps[capName]?.textContent;
  }
}

class ContigUS extends HTMLElement {
  #controller;
  #allStates = new Map();
  #stateList;
  svg;
  holder;
  #zzTop;
  #isAppending = false;

  static get observedAttributes() {
    return ["show-states"];
  }

  constructor() {
    super();
    for (const [id, name, x, y, d, area, votes, adj] of stateData) {
      const state = new State({ id, name, x, y, d, area, votes, adj });
      this.#allStates.set(id, state);
      this[id] = state;
    }
    this.#allStates.delete("US");
  }

  connectedCallback() {
    this.#controller = new AbortController();
    const { signal } = this.#controller;

    if (!this.hasAttribute("no-events")) {
      this.addEventListener("click", this, { signal }); // Bubbles up to host element!
      this.forEachState((state) => {
        state.group.addEventListener("pointerenter", this, { signal });
        state.group.addEventListener("pointerleave", this, { signal });
      });
    }

    if (this.svg) return;

    this.svg = makeTag({
      svg: {
        viewBox: this.getAttribute("view-box") || "0 0 760 400",
        preserveAspectRatio: "xMidYMid meet",
      },
    });

    this.svg.append(...this.querySelectorAll("pattern"));

    this.holder = makeTag({
      g: {
        [`data-${tagName}-all-states`]: this.id,
      },
    });

    this.svg.append(this.holder);

    if (this.hasAttribute("us-border")) {
      let zindex = "prepend";
      const atts = { fill: "none", [`data-${tagName}-border`]: "US" };
      const tmp = this.getAttribute("us-border") ?? "";

      for (const token of tmp
        .split(/(?:\s*,\s*|\s+)(?![^()]*\))/)
        .filter(Boolean)) {
        if (token.toLowerCase() === "top") {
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

      this.svg[zindex](this.US.shape);
    }

    this.showStates(this.getAttribute("show-states"));

    if (this.hasAttribute("dc-star")) {
      this.DC.shape.setAttribute(
        "d",
        "M603 188 m 0 -10 2.25 7 7.26 0 -5.8 4.3 2.25 7 -5.8 -4.3 -5.8 4.3 2.25 -7 -5.8 -4.3 7.2 0z",
      );
    }

    if (!this.hasAttribute("no-abbreviations")) {
      this.set("ID", (s) => s.id);
    }

    this.append(this.svg);

    this.forEachState((s) => {
      const { width, height } = s.shape.getBBox();
      s.bbox = width * height;
    });

  }

  disconnectedCallback() {
    this.#controller?.abort();
    this.#controller = null;
  }

  handleEvent(e) {
    const attr = `data-${tagName}-group`;
    const group = e.target.closest(`[${attr}]`);
    const state = group && this.#allStates.get(group.getAttribute(attr));

    if (!state) return;

    if (e.type === "click") {
      dispatch(this, "click", state);
    } else if (e.type === "pointerenter") {
      if (this.#zzTop !== group) {
        this.#zzTop = group;
        if (group.parentNode === this.holder) {
          this.#isAppending = true;
          this.holder.appendChild(group);
          queueMicrotask(() => (this.#isAppending = false));
        }
        dispatch(this, "enter", state);
      }
    } else if (e.type === "pointerleave") {
      if (this.#isAppending) return;
      if (this.#zzTop === group) {
        this.#zzTop = null;
        dispatch(this, "leave", state);
      }
    }
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue !== newValue && name === "show-states" && this.svg) {
      this.showStates(newValue);
    }
  }

  forEachState(callback) {
    this.#allStates.forEach(callback);
    return this;
  }

  set(thing, from) {
    try {
      const key = thing.replace(/[^A-Za-z0-9_-]/g, "");
      const handler = key.startsWith("--")
        ? (s, v) =>
          v == null
            ? s.group.style.removeProperty(key)
            : s.group.style.setProperty(key, v)
        : /^(?:(?:fill|stroke)(?:-width|-opacity)?|opacity|transform|data-[\w-]+)$/.test(key)
          ? (s, v) =>
            v == null
              ? s.group.removeAttribute(key)
              : s.group.setAttribute(key, v)
          : /^(?:scale|translate)$/.test(key)
            ? (s, v) =>
              v == null
                ? s.group.removeAttribute("transform")
                : s.group.setAttribute("transform", `${key}(${String(v).replace(/px/gi, "")})`)
            : /^class(from)?$/i.test(key)
              ? (s, v) => v && s.group.classfrom.toggle(v)
              : (s, v) => {
                let el = s.caps[key];
                if (v == null) return (el?.remove(), delete s.caps[key]);
                if (!el) {
                  el = s.caps[key] = makeTag({
                    div: {
                      [`data-${tagName}-${key}`]: s.id,
                      style: `
                        transform-origin:${s.x}px ${s.y}px;
                        text-align:center;
                        white-space:pre;
                        font-size:var(--${tagName}-${key}-size, inherit);
                        color:var(--${tagName}-${key}-color, inherit)`,
                    },
                  });
                  s.caption.append(el);
                }
                el.textContent = v;
              };

      if (from && typeof from === "object") {
        const entries =
          typeof from[Symbol.iterator] === "function"
            ? from
            : Object.entries(from);
        for (const [id, v] of entries) {
          const s = this[id];
          if (s) handler(s, v);
        }
      } else {
        const isFn = typeof from === "function";
        this.forEachState((s) => handler(s, isFn ? from(s) : from));
      }
    } catch (T) {
      console.error(T);
    }

    return this;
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
        : this.setAttribute(
          "show-states",
          Array.isArray(ids) ? ids.join(" ") : ids,
        );
    }

    this.holder.replaceChildren(...this.#stateList.map((s) => s.group));

    const dc = this.#allStates.get("DC");
    dc.group.remove();
    if (ids == null) this.#stateList.push(dc);
    if (this.#stateList.includes(this.DC)) this.svg.append(dc.group);

    return this;
  }
}

customElements.define(tagName, ContigUS);
