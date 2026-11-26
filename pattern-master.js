const log = console.log;

const dataPrefs =
  [...document.scripts].find(
    (s) => s.src && new URL(s.src, document.baseURI).href === import.meta.url,
  )?.dataset?.prefs || "{}";

const prefs = {
  ...{
    // fix: "nutz",
    svgNS: "http://www.w3.org/2000/svg",
  },
  ...JSON.parse(dataPrefs),
};

const svgDefsMap = new WeakMap();

const allDs = {
  dots: "M1 .5a.5 .5 0 1 0 0.01 0Z",
  hatch: "M0 0 V2H1V0Z",
  chex: "M0 0H1V2H2V1H0Z",
  check: "M0 0H1V2H2V1H0Z",
  cross: "M0 0V2H2V1.75H.25V0Z",
  strip: "M.5 0H1.5L0 1.5V.5ZM2 .5V1.5L1.5 2H.5Z",
  wave: "M0 0H.5V.5H0ZM1 0H2V.5H1.5V1.5H.5V2H0V1H1V0Z",
  love: "M1.5 1.5 h-.8 a.3 .3 0 0 1 0 -.8 a.3 .3 0 0 1 .8 0 z",
  stix: "M.375 .375h.25v.5h.25v-.5h.75v.25h-.5v.25h.5v.75h-.25v-.5h-.25v.5h-.75v-.25h.5v-.25h-.5",
  stars: "M.45 .45l.50 .25l.41 -.4l-.09 .57l.51 .26l-.57 .08l-.08 .57l-.26 -.51l-.57 .09l.4 -.41 z",
  curve:
    "M.75 -.25A.75 .75 0 0 0 .25 .25A.75 .75 0 0 1 -.25 .75V-.25ZM1.25 2.25A.75 .75 0 0 0 1.75 1.75A.75 .75 0 0 1 2.25 1.25V2.25ZM-.25 1.75A.75 .75 0 0 1 .25 1.25A.75 .75 0 0 0 .75 .75A.75 .75 0 0 1 1.25 .25A.75 .75 0 0 0 1.75 -.25L2.25 .25A.75 .75 0 0 1 1.75 .75A.75 .75 0 0 0 1.25 1.25A.75 .75 0 0 1 .75 1.75A.75 .75 0 0 0 .25 2.25Z",
  scales:
    "M0 2V1.8A1.5 1.5 0 0 1 1.6 1.6A1.5 1.5 0 0 1 1.8 0H2V.2A1.3 1.3 0 0 0 2 1.8V2H1.8A1.3 1.3 0 0 0 .2 2ZM0 .2A1.3 1.3 0 0 1 .2 0H0Z",
  hound:
    "M0 0H.5V1L.75 .75V.25L1 .5L1.25 .25V.75L1.5 1V0H2V.5L1.75 .25V.75L1.5 1V2L1.75 1.75V1.25L2 1.5V2H1.5L1.25 1.75V1.25L1 1.5L.75 1.25V1.75L.5 2H0V1.5L.25 1.25V1.75L.5 2V1L.25 .75V.25L0 .5Z",
  plaid:
    "M0 1.2V0h1v.2l.2 -.2h.2l-.4 .4v.2l.6 -.6h.2l-.8 .8v.2l1 -1v.2l-.8 .8h-.2l-1 1v-.2l.8 -.8H.6l-.6 .6v-.2l.4 -.4h-.2zM.2 2h.6l.2 -.2v-.2l-.4 .4h-.2l.6 -.6v-.2zM1.4 1H2V.8l-.2 .2h-.2l.4 -.4V.4",
  livingthings:
    "M.07 .6 L.52 .1 L.9 .59 L.5 .95 M 1.1 1.5 l.4 -.4 l.4 .4 l-.4 .4 z M.74 1.86L.34 1.78A.2 .2 0 0 1 .44 1.34A.2 .2 0 0 1 .86 1.46Z M1.8 .8H1.4A.2 .2 0 0 1 1.4 .4A.2 .2 0 0 1 1.8 .4Z ",
  clueless: `
     M.8 .8h.1l-.1 -.1v-.1l.2 .2h.1l-.3 -.3v-.1l.4 .4
     h.1l.4 .4h-.1l-.4 -.4v.1l.3 .3h-.1l-.2 -.2v.1l.1 .1h-.1
     v.1l-.1 -.1h-.1l.2 .2v.1l-.3 -.3h-.1l.4 .4v.1l-.4 -.4v-.1
     l-.4 -.4h.1l.3 .3v-.1l-.2 -.2h.1l.1 .1z

     M.1 .1h.7l.4 .4v-.1l-.3 -.3h.1l.2 .2v-.1l-.1 -.1h.8 
     v.7h-.1l.1 .1v.1l-.2 -.2h-.1l.3 .3v.1l-.4 -.4h-.1l.4 .4h.1v.7
     h-.7v-.1l-.4 -.4v.1l.4 .4h-.1l-.3 -.3v.1l.2 .2h-.1l-.1 -.1v.1h-.7v-.8
     l.1 .1h.1l-.2 -.2v-.1l.3 .3h.1l-.4 -.4
     L.1 .1L0 0V2H2V0H0z

     M.2 .8h.1l.4 .4h-.1z
     M.8 .3v-.1l.4 .4v.1z

  `,
};

const makePath = (d, f) => {
  return `<path d="${d}" fill="${f}" fill-rule="evenodd" stroke="none" stroke-width="0" />`;
};

const MIG = (defs, id, url, scl = 1) => {
  defs.insertAdjacentHTML(
    "beforeend",
    `<pattern id="${id}" width="1" height="1"><image href="${url}" transform="scale(${scl})" /></pattern>`,
  );
};

const PAT = (defs, id, typ, ...opts) => {
  const [scl = 1.3, rot = 45] = [...opts.filter((a) => !isNaN(Number(a)))];
  const [col = "currentColor", bak] = [...opts.filter((a) => CSS.supports("color", a))];
  const hasPrefix = typ.toLowerCase().startsWith("x");
  const baseType = hasPrefix ? typ.slice(1) : typ;

  defs.insertAdjacentHTML(
    "beforeend",
    `<pattern id="${id}" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot}) scale(${scl})">` +
      `${bak ? makePath("M0 0H2V2H0Z", bak) : ""}` +
      `${makePath((hasPrefix ? "M0 0H2V2H0Z" : "") + (allDs[baseType] || baseType), col)}` +
      `</pattern>`,
  );
};

const SKT = (defs, id, opts, obj) => {
  const newG = sketch.svg(obj).path(obj.getAttribute("d"), opts);
  newG.setAttribute("transform", obj.getAttribute("transform") ?? "");
  const { x, y, width, height } = obj.getBBox();
  return defs.insertAdjacentHTML(
    "beforeend",
    `<pattern id="${id}" width="1" height="1" patternUnits="objectBoundingBox" viewBox="${x} ${y} ${width} ${height}" preserveAspectRatio="none">${
      CSS.supports("color", opts.background)
        ? `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="darkred" />`
        : ""
    }${newG.outerHTML}</pattern>`,
  );
};

const makeURL = (defs, id, fill, obj) => {
  return /^sketch/.test(fill)
    ? (SKT(
        defs,
        id,
        fill
          .match(/\(\s*(.*)\s*\)$/s)[1]
          .split(/\s*,\s*(?![^(]*\))/s)
          .reduce((j, item) => {
            const [key, value] = item.split(/\s*:\s*/);
            j[key] = value ?? true;
            return j;
          }, {}),
        obj,
      ),
      `url(#${id})`)
    : /^ima?g\w*\(/.test(fill)
      ? (MIG(defs, id, ...fill.match(/\((.*)\)$/)[1].split(/,/)), `url(#${id})`)
      : /^pat\w*\(/.test(fill)
        ? (PAT(defs, id, ...fill.match(/\((.*)\)$/)[1].split(/,(?![^(]*\))/)), `url(#${id})`)
        : fill;
};

const makeID = (v) => {
  return btoa(encodeURIComponent(v)).replace(/[+/=]/g, "_");
};

const handleFill = (obj) => {
  const fill = obj.getAttribute("fill");
  const svg = obj.closest?.("svg");
  const defs = svg ? svgDefsMap.get(svg) : null;

  if (!/^(?:sketch|pat|ima?g)\w*\(/i.test(fill) || !defs) return;

  const id =
    obj.localName === "pattern"
      ? obj.id
      : fill.startsWith("sketch")
        ? `sketch-${obj.id ? obj.id : crypto.randomUUID()}`
        : makeID(fill);

  obj.setAttribute(
    "fill",
    defs.querySelector(`#${id}`) ? `url(#${id})` : makeURL(defs, id, fill, obj),
  );

  if (id === obj.id) obj.remove();
};

const handleNode = (n) => {
  if (n.nodeType !== 1) return;
  if (n.localName === "svg") processSVG(n);
  n.querySelectorAll?.("svg").forEach(processSVG);
  if (n.getAttribute("fill")) handleFill(n);
};

const processSVG = (svg) => {
  let defs = svgDefsMap.get(svg) || svg.querySelector("defs");

  if (!defs) {
    defs = document.createElementNS(prefs.svgNS, "defs");
    svg.appendChild(defs);
  }

  svgDefsMap.set(svg, defs);

  svg.querySelectorAll("[fill]").forEach(handleFill);
};

document.querySelectorAll('svg, object[type="image/svg+xml"]').forEach((obj) => {
  obj.addEventListener("load", () => {
    processSVG(obj.contentDocument?.querySelector("svg") || obj);
  });
});

const observer = new MutationObserver((mutations) => {
  mutations.forEach((m) => {
    if (m.type === "attributes") handleFill(m.target);
    else m.addedNodes.forEach(handleNode);
  });
});

observer.observe(document.documentElement, {
  attributes: true,
  childList: true,
  subtree: true,
  attributeFilter: ["fill"],
});

//paper.setup(document.createElement('canvas'));
const handleBool = (group) => {
  const op = group.getAttribute("data-bool"); // unite, subtract, intersect, exclude
  if (!op || !window.paper) return;

  // 1. Recursively process any nested boolean groups first
  group.querySelectorAll("g[data-bool]").forEach(handleBool);

  // 2. Import all direct child shapes/paths into Paper.js items
  const items = [];
  group.querySelectorAll(":scope > *").forEach((child) => {
    if (child.localName === "g") return; // skip processed groups
    // Import SVG node or use element geometry
    const imported = paper.project.importSVG(child);
    if (imported) items.push(imported);
  });

  if (items.length === 0) return;

  // 3. Reduce/combine the items using the specified Paper.js boolean method
  let result = items[0];
  for (let i = 1; i < items.length; i++) {
    if (typeof result[op] === "function") {
      const nextResult = result[op](items[i]);
      result.remove();
      items[i].remove();
      result = nextResult;
    }
  }

  // 4. Export the final combined geometry back to SVG path data
  const pathData = result.exportSVG({ asString: true }); // or result.pathData
  result.remove();

  // 5. Replace the <g> container with a standard <path> element
  const pathElem = document.createElementNS(prefs.svgNS, "path");
  pathElem.setAttribute("d", pathData);
  
  // Copy over fill, stroke, transform, or id if present on the group
  ["fill", "stroke", "transform", "id", "class"].forEach((attr) => {
    if (group.hasAttribute(attr)) {
      pathElem.setAttribute(attr, group.getAttribute(attr));
    }
  });

  group.replaceWith(pathElem);

  // 6. Automatically trigger your existing fill handler on the new path!
  handleFill(pathElem);
};