const log = console.log; // !!! DEBUGG !!!

const svgNS = "http://www.w3.org/2000/svg";

const svgDefsMap = new WeakMap();
const fillCaches = new WeakMap();

const getFillCache = (doc) => {
  let cache = fillCaches.get(doc);

  if (!cache) {
    cache = new Map();
    fillCaches.set(doc, cache);
  }

  return cache;
};

const allDs = {
  dots: "M1 .5a.5 .5 0 1 0 0.01 0Z",
  hatch: "M0 0 V2H1V0Z",
  chex: "M0 0H1V2H2V1H0Z",
  check: "M0 0H1V2H2V1H0Z",
  cross: "M-99 .9H.9V-99H1.1V.9H99V1.1H1.1V99H.9V1.1H-99Z",
  saw: "M0 2V1L1 0L2 1V2L1 1Z",
  strip: "M.5 0H1.5L0 1.5V.5ZM2 .5V1.5L1.5 2H.5Z",
  wave: "M0 0H.5V.5H0ZM1 0H2V.5H1.5V1.5H.5V2H0V1H1V0Z",
  curve: "M0 0.5c1 -.5 1 .5 2 0v1c-1 .5 -1 -.5 -2 0z",
  love: "M1.5 1.5 h-.8 a.3 .3 0 0 1 0 -.8 a.3 .3 0 0 1 .8 0 z",
  stars: "M.45 .45l.50 .25l.41 -.4l-.09 .57l.51 .26l-.57 .08l-.08 .57l-.26 -.51l-.57 .09l.4 -.41z",
  stix: "M.375 .375h.25v.5h.25v-.5h.75v.25h-.5v.25h.5v.75h-.25v-.5h-.25v.5h-.75v-.25h.5v-.25h-.5z",
  comb: `M.56 1.3V.7L1 .45l.44.25v.6L1 1.55zM0 1V.45L.44.7v.6L0 1.55zm1.56.3V.7L2 .45v1.1M.06.3V0h.88v.3L.5.55zm1 0V0h.88v.3L1.5.55zM.5 2H.06v-.3l.44-.25.44.25V2zm1 0h-.44v-.3l.44-.25.44.25V2z`,
  jank: `
  M 1 1 m-.44 .3 v-.6 l.44 -.25 l.44 .25 v.6 l-.44 .25z
  M 0 1 v-.55 l.44 .25 v.6 l-.44 .25z
  M 2 1 m-.44 .3 v-.6 l.44 -.25 v1.1
  M .5 0 m-.44 .3 v-.3 h .88 v .3 l-.44 .25z
  M 1.5 0 m-.44 .3 v-.3 h .88 v .3 l-.44 .25z
  M .5 2 h-.44 v-.3 l.44 -.25 l.44 .25 v.3z 
  M 1.5 2 h-.44 v-.3 l.44 -.25 l.44 .25 v.3z 
  `,
  scales:
    "M0 2V1.8A1.5 1.5 0 0 1 1.6 1.6A1.5 1.5 0 0 1 1.8 0H2V.2A1.3 1.3 0 0 0 2 1.8V2H1.8A1.3 1.3 0 0 0 .2 2ZM0 .2A1.3 1.3 0 0 1 .2 0H0Z",
  plaid:
    "M0 1.2V0h1v.2l.2 -.2h.2l-.4 .4v.2l.6 -.6h.2l-.8 .8v.2l1 -1v.2l-.8 .8h-.2l-1 1v-.2l.8 -.8H.6l-.6 .6v-.2l.4 -.4h-.2zM.2 2h.6l.2 -.2v-.2l-.4 .4h-.2l.6 -.6v-.2zM1.4 1H2V.8l-.2 .2h-.2l.4 -.4V.4z",
};

const makePath = (d, f, transform = "") => {
  return `<path d="${d}" fill="${f}" fill-rule="evenodd" stroke="none" stroke-width="0" ${transform ? `transform-origin="1 1" transform="${transform}"` : ""} />`;
};

const MIG = (defs, id, url, scl = 1) => {
  defs.insertAdjacentHTML(
    "beforeend",
    `<pattern id="${id}" width="1" height="1">
      <image href="${url}" transform="scale(${scl})" />
     </pattern>`,
  );
};

const PAT = (defs, id, typ, ...opts) => {
  let rot = 45;
  const colors = [];
  const scales = [];

  for (const opt of opts) {
    const val = String(opt).trim();
    const lower = val.toLowerCase();

    if (lower.endsWith("deg")) {
      rot = parseFloat(val);
    } else if (val.endsWith("%")) {
      scales.push(parseFloat(val) / 100);
    } else if (CSS.supports("color", val)) {
      colors.push(val);
    } else if (!isNaN(Number(val))) {
      scales.push(Number(val));
    }
  }

  // scales[0] = pattern container scale, scales[1] = inner path scale
  const [patternScl = 1.3, pathScl] = scales;
  const [col = "currentColor", bak] = colors;
  const hasPrefix = typ.toLowerCase().startsWith("x");
  const baseType = hasPrefix ? typ.slice(1) : typ;

  const pathTransform = pathScl ? `scale(${pathScl})` : "";

  defs.insertAdjacentHTML(
    "beforeend",
    `<pattern id="${id}" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(${rot}) scale(${patternScl})">` +
      `${bak ? makePath("M0 0H2V2H0Z", bak) : ""}` +
      `${makePath((hasPrefix ? "M0 0H2V2H0Z" : "") + (allDs[baseType] || baseType), col, pathTransform)}` +
      `</pattern>`,
  );
};

const SKT = (defs, id, opts, obj) => {
  if (!globalThis.rough) {
    console.warn("rough.js needed as rough for sketch");
    return;
  }

  const newG = rough.svg(obj).path(obj.getAttribute("d"), opts);
  newG.setAttribute("transform", obj.getAttribute("transform") ?? "");

  let x = 0,
    y = 0,
    width = 100,
    height = 100;

  try {
    const bbox = obj.getBBox();
    if (bbox.width > 0 && bbox.height > 0) {
      ({ x, y, width, height } = bbox);
    }
  } catch {
    const vbox = obj.getAttribute("viewBox");
    if (vbox) {
      [x, y, width, height] = vbox.split(/\s+/);
    }
  }

  defs.insertAdjacentHTML(
    "beforeend",
    `<pattern id="${id}" width="1" height="1" patternUnits="objectBoundingBox"
       viewBox="${x} ${y} ${width} ${height}" preserveAspectRatio="none">
      ${
        CSS.supports("color", opts.background)
          ? `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${opts.background}" />`
          : ""
      }
      ${newG.outerHTML}
    </pattern>`,
  );
};

const makeURL = (defs, id, fill, obj) => {
  if (/^sketch\(/.test(fill)) {
    SKT(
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
    );
  } else if (/^ima?g\w*\(/.test(fill)) {
    MIG(defs, id, ...fill.match(/\((.*)\)$/)[1].split(/,/));
  } else if (/^pat\w*\(/.test(fill)) {
    PAT(defs, id, ...fill.match(/\((.*)\)$/)[1].split(/,(?![^(]*\))/));
  } else {
    return fill;
  }
  return `url(#${id})`;
};

const xxx_handleFill = (obj) => {
  const fill = obj.getAttribute("fill");
  const svg = obj.closest?.("svg");
  const defs = svg ? svgDefsMap.get(svg) : null;

  if (!/^(?:sketch|pat|ima?g)\w*\(/i.test(fill) || !defs) return;

  const isSketch = /^sketch\(/i.test(fill);
  const fillCache = getFillCache(obj.ownerDocument);

  // Skip global caching for sketches so each element gets its own unique geometry pattern
  if (!isSketch && fillCache.has(fill)) {
    obj.setAttribute("fill", `url(#${fillCache.get(fill)})`);
    return;
  }

  // Generate a unique ID (random UUID for sketches, base64 hash for patterns/images)
  const id =
    obj.localName === "pattern"
      ? obj.id
      : isSketch
        ? `sketch-${crypto.randomUUID()}`
        : btoa(encodeURIComponent(fill)).replace(/[+/=]/g, "_");

  // Only cache non-sketch fills
  if (!isSketch) {
    fillCache.set(fill, id);
  }

  obj.setAttribute(
    "fill",
    defs.querySelector(`#${id}`) ? `url(#${id})` : makeURL(defs, id, fill, obj),
  );

  if (id === obj.id) obj.remove();
};

const handleFill = (obj) => {
  const fill = obj.getAttribute("fill");
  const svg = obj.closest?.("svg");
  const defs = svg ? svgDefsMap.get(svg) : null;

  if (!/^(?:sketch|pat|ima?g)\w*\(/i.test(fill) || !defs) return;

  const fillCache = getFillCache(obj.ownerDocument);

  if (fillCache.has(fill)) {
    obj.setAttribute("fill", `url(#${fillCache.get(fill)})`);
    return;
  }

  const id =
    obj.localName === "pattern"
      ? obj.id
      : fill.startsWith("sketch")
        ? `sketch-${obj.id ? obj.id : crypto.randomUUID()}`
        : btoa(encodeURIComponent(fill)).replace(/[+/=]/g, "_");

  fillCache.set(fill, id);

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
  let defs = svgDefsMap.get(svg);

  if (!defs) {
    defs = document.createElementNS(svgNS, "defs");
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
  const pathElem = document.createElementNS(svgNS, "path");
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
