const log = console.log; // !!! DEBUGG !!! //

const stateString = (`
  US,The United States,360,190,40 15 345 0 0 -5 6 0 0 5 66 18 -34 23.5 25 0 0 0 28 -19.5 0 11 14.5 8.6 31 0 4 11.4 -11.5 0 0 6 -3 -6 -26 0 -9 27 12 -15 -10 30 0 33 12 0 3 -5 0 -42 16 -22 18.75 0 7.75 21 -11.25 15.5 3.75 3.5 9.5 -13 8.5 23 -14 19 0 0 14 7 49 -44.4 0 -17.6 14 5 18 0 0 -17 21 -19 60 0 11 -44 19 0 0 34 10 10 -36 36 7 7 -6 6 15 15 6 -6 -5 -5 -4 4 4 -4 5 5 -6 6 -10 10 -5 -5 0 14 -42 0 -5 5 0 4 20 0 -1 1 -20 0 1 -1 -2 -2 -5 5 6 6 0 23 -14 0 -8 -8 0 14 6 6 0 0 -15 15 -9 -9 0 -14 -1 2 0 10 -15 0 0 0 10 10 -7 7 12 12 0 0 -7 7 12 0 -9 9 -6 0 0 8 -17 19 -7 0 -35 46 20 55 0 24 -15 0 -20 -40 0 -20 -17 -10 -17 6 0 -10 -53 0 -6 -3 -3 6 11 0 0 7 12 6 -2 4 -10 -5 -22 0 0 -5 -31 0 -45 26 0 26 -32 -17.5 -21 -34.5 -8 0 0 18.3 -33 -18.3 -18.5 -31 -22.5 0 0 6 -39 0 -42 -17 -38 0 0 -6 -26 -23 -11 0 0 -11 -32 -29.5 0 -14.5 -11 -11 0 -53 6 -70 -12 -41 25 0 -4 21 3.5 0 4.5 -22|
  WA,Washington,70,45,40 15 73 0 0 55 -68 6 -16 -6 -12 -41 25 0 -4 21 3.5 0 4.5 -22|
  OR,Oregon,70,107,29 70 16 6 68 -6 7 7 -13 16 6 5 0 42 -90 0|
  CA,California,70,220,23 140 52 0 0 50 73 67 -7 31 -38 0 0 -6 -26 -23 -11 0 0 -11 -32 -29.5 0 -14.5 -11 -11|
  NV,Nevada,113,185,75 140 75 0 0 93 -8 0 0 18.4 -67 -61.4|
  ID,Idaho,146,110,113 15 13 0 0 22 19 29 4 0 0 13 5 0 15.6 24 17.4 -11 0 48 -74 0 0 -42 -6 -5 13 -16 -7 -7|
  UT,Utah,181,186,150 140 37 0 0 16 25 0 0 64 -62 0|
  AZ,Arizona,180,257,150 220 62 0 0 85 -29 0 -42 -17 7 -31 -6 -5.6 0 -18.4 8 0|
  NM,New Mexico,249,257,212 220 74 0 0 9 0 0 0 67 -43 0 1.5 3 -22.5 0 0 6 -10 0|
  CO,Colorado,255,189,212 156 88 0 0 64 -88 0|
  WY,Wyoming,230,122,187 88 88 0 0 68 -88 0|
  MT,Montana,205,50,126 15 149 0 0 73 -88 0 0 4 -17.4 11 -15.6 -24 -5 0 0 -13 -4 0 -19 -29|
  ND,North Dakota,318,43,275 15 87 0 7 56 -94 0|
  SD,South Dakota,320,97,275 71 94 0 -6 9 4 3 0 45 -25 -6 -67 0|
  NE,Nebraska,325,147,275 122 67 0 25 6 18 44 -85 0 0 -16 -25 0|
  KS,Kansas,342,196,300 172 85 0 6 14 0 34 -91 0|
  OK,Oklahoma,356,245,286 220 105 0 0 50 -43 0 -23 -13 0 -28 -39 0|
  TX,Texas,333,310,286 229 39 0 0 28 23 13 50 0 0 27 4 3 0 30 -45 26 0 26 -32 -17.5 -21 -34.5 -8 0 0 18.3 -33 -18.3 -20 -34 43 0|
  LA,Louisiana,416,300,398 280 37 0 0 10 -10.75 20 28.75 0 0 10 -6 -3 -3 6 11 0 0 7 12 6 -2 4 -10 -5 -22 0 0 -5 -31 0 0 -30 -4 -3|
  AR,Arkansas,416,253,391 227 56 0 -5 10 10 0 -17 34 0 9 -37 0 0 -10 -7 0|
  MO,Missouri,415,197,381.4 163 46.6 -1 4 4 0 11 30 40 -10 20 -10 0 5 -10 -56 0 0 -41|
  IA,Iowa,405,137,367 114 65 0 0 6 16 20 -16 26 -4 -4 -46.6 1 -14.4 -35|
  MN,Minnesota,392,60,362 15 23 0 0 -5 6 0 0 5 66 18 -42 29 0 30 17 16 0 6 -65 0 0 -31 -4 -3 6 -9|
  WI,Wisconsin,448,92,415 62 8 -5.5 25 0 28 18.5 0 20 12 -15 -10 30 0 20 -38 0 -8 -10 0 -6 0 -6 -17 -16|
  MI,Michigan,514,120,448 56.5 28 -19.5 0 11 14.5 8.6 31 0 4 11.4 -11.5 0 0 6 13.75 0 7.75 21 -11.25 15.5 3.75 3.5 9.5 -13 8.5 23 -14 19 -42 0 3 -5 0 -42 16 -22 5 0 -3 -6 -26 0 -9 27 0 -20|
  IN,Indiana,498,170,478 143 37 0 0 47 -37 18|
  IL,Illinois,458,174,440 130 38 0 0 87 -16 0 -30 -40 0 -11 16 -26|
  KY,Kentucky,514,211,462 217 16 0 0 -9 37 -18 27 8 7 14 -14 14 -60 0 -1 3 -18 0|
  TN,Tennesee,497,238,456 229 18 0 1 -3 70 0 -19 24 -80.5 0|
  MS,Mississippi,453,282,445.5 250 24.5 0 0 70 -17 0 0 -10 -28.75 0 10.75 -20 0 -19|
  AL,Alabama,489,282,470 250 34 0 8.3 60 -32.3 0 0 10 -10 0|
  FL,Florida,556,358,480 310 32.3 0 0.7 5 36 0 0 -5 10 0 -4 5 20 55 0 24 -15 0 -20 -40 0 -20 -17 -10 -17 6 0 -10 -26 0|
  GA,Georgia,529,282,504 250 35 0 -4 5 32.5 43 -8.5 12 -10 0 0 5 -36 0|
  SC,South Carolina,564,268,535 255 7 -9 17 0 3 4 14 0 14 19 -22.5 29|
  NC,North Carolina,588,242,545 226 79 0 -7 7 12 0 -9 9 -6 0 0 8 -17 19 -7 0 -14 -19 -14 0 -3 -4 -17 0 -3 4 -13 0|
  WV,West Virginia,564,196,542 198 22 -20 4 -16 0 12 13 0 0 10 19 -6 5 5 -3 3 -5 -5 -18.5 21 0 -5 -15 20 -12 0|
  VA,Virginia,590,212,535 226 14 -14 2.5 5 12 0 15 -20 0 5 18.5 -21 5 5 3 -3 9 9 -5 5 10 10 -7 7 12 12|
  DC,Columbia,634,218,609 179 l 9 9 l -9 9 l -9 -9|
  MD,Maryland,653,204,581 174 50 0 0 19 18 0 -15 15 -9 -9 0 -14 -1 2 0 10 -15 0 5 -5 -14 -14 -19 6|
  DE,Delaware,655,188,631 173 a 6 6 0 0 1 12 0 l 0 14 6 6 -18 0|
  OH,Ohio,540,170,515 143 17 0 14 7 22 -20 0 32 -4 16 -22 20 -27 -8|
  PA,Pennsylvania,609,148,568 130 17 -15.5 0 7.5 54 0 15 15 -12 12 11 12 -10 12 a 6 6 0 0 0 -12 0 v 1 h -63|
  NJ,New Jersey,656,172,642 149 12 -12 10 10 -5 5 6 6 0 23 -14 0 -8 -8 10 -12|
  NY,New York,636,106,585 114.6 10 -9 0 -17.6 14 5 18 0 0 -17 21 -19 18 0 0 92 20 0 -1 1 -20 0 1 -1 -27 -27 -54 0|
  CT,Connecticut,678,130,666 120 25 0 0 20 -20 0 -5 5 z|
  RI,Rhode Island,701,130,691 120 16 0 6 6 0 14 -22 0|
  MA,Massachussets,691,109,666 97 42 0 4 -4 7 7 -6 6 15 15 6 -6 -5 -5 -4 4 4 -4 5 5 -6 6 -10 10 -11 -11 -41 0|
  VT,Vermont,676,67,666 57 26 0 -10 40 -16 0|
  NH,New Hampshire,696,90,692 57 16 0 0 40 -26 0|
  ME,Maine,724,58,708 57 11 -44 19 0 0 34 10 10 -40 40|
  AK,Alaska,86,334,70 290 40 20 -1 57 9 9 2 -2 10 10 -4 4 -20 -20 -42 0 a 60 60 0 0 1 -40 22 a 50 50 0 0 0 30 -16 l -18 -18 20 -20 12 0 -4 -4 -20 0 -8 -8 10 -10 16 8 4 -4 -16 -8|
  HI,Hawai'i,210,360,230 350 8 8 -8 8 -2 -2 2 -2 -4 -4 4 -4 z m -12 -4 h 4 v 4 h -4 z m -12 -4 h 3 v 3 h -3 z m -14 -5 h 3 v 3 h -3
`
  .split("|")
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => line.split(",")));

const absolute_stateString = (`
  US,The United States,360,190,
  40 15
  385 15 385 10 391 10 391 15 457 33
  423 56.5 448 56.5
  448 56.5 476 37 476 48 490.5 56.6 521.5 56.6 525.5 68 514 68 514 74 511 68 485 68 476 95 
  488 80 478 110
  478 143
  490 143 493 138 493 96 509 74
  527.75 74 535.5 95 524.25 110.5 528 114 537.5 101 546 124 532 143 
  532 143 546 150
  595 105.6 595 88 609 93 627 93 627 76 648 57
  708 57 719 13 738 13 738 47 748 57 
  712 93 719 100 713 106 728 121 734 115 729 110 725 114 729 110 734 115 728 121 718 131 
  713 126 713 140
  671 140 666 145
  666 149 686 149 685 150 665 150 666 149
  664 147 659 152 665 158 665 181 651 181 643 173
  643 187 649 193
  649 193 634 208 625 199 625 185 624 187 624 197 609 197
  609 197 619 207 612 214 624 226
  624 226 617 233 629 233 620 242 614 242 614 250 597 269 590 269
  555 315 575 370 575 394 560 394 540 354 540 334 523 324 506 330 506 320
  453 320 447 317 444 323 455 323 455 330 467 336 465 340 455 335 433 335 433 330 402 330 
  357 356 357 382 325 364.5 304 330 296 330 296 348.3 263 330
  244.5 299 222 299 222 305
  183 305
  141 288 103 288 103 282 77 259 66 259 66 248 34 218.5 34 204 23 193
  23 140
  29 70 17 29 42 29 38 50 41.5 50 46 28
  |
  WA,Washington,70,45,40 15 113 15 113 70 45 76 29 70 17 29 42 29 38 50 41.5 50 46 28|
  OR,Oregon,70,107,29 70 45 76 113 70 120 77 107 93 113 98 113 140 23 140|
  CA,California,70,220,23 140 75 140 75 190 148 257 141 288 103 288 103 282 77 259 66 259 66 248 34 218.5 34 204 23 193|
  NV,Nevada,113,185,75 140 150 140 150 233 142 233 142 251.4 75 190|
  ID,Idaho,146,110,113 15 126 15 126 37 145 66 149 66 149 79 154 79 169.6 103 187 92 187 140 113 140 113 98 107 93 120 77 113 70|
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
  IN,Indiana,498,170,478 143 515 143 515 190 478 208|
  IL,Illinois,458,174,440 130 478 130 478 217 462 217 432 177 432 166 448 140|
  KY,Kentucky,514,211,462 217 478 217 478 208 515 190 542 198 549 212 535 226 475 226 474 229 456 229|
  TN,Tennesee,497,238,456 229 474 229 475 226 545 226 526 250 445.5 250|
  MS,Mississippi,453,282,445.5 250 470 250 470 320 453 320 453 310 424.25 310 435 290 435 271|
  AL,Alabama,489,282,470 250 504 250 512.3 310 480 310 480 320 470 320|
  FL,Florida,556,358,480 310 512.3 310 513 315 549 315 549 310 559 310 555 315 575 370 575 394 560 394 540 354 540 334 523 324 506 330 506 320 480 320|
  GA,Georgia,529,282,504 250 539 250 535 255 567.5 298 559 310 549 310 549 315 513 315|
  SC,South Carolina,564,268,535 255 542 246 559 246 562 250 576 250 590 269 567.5 298|
  NC,North Carolina,588,242,545 226 624 226 617 233 629 233 620 242 614 242 614 250 597 269 590 269 576 250 562 250 559 246 542 246 539 250 526 250|
  WV,West Virginia,564,196,542 198 564 178 568 162 568 174 581 174 581 184 600 178 605 183 602 186 597 181 578.5 202 578.5 197 563.5 217 551.5 217|
  VA,Virginia,590,212,535 226 549 212 551.5 217 563.5 217 578.5 197 578.5 202 597 181 602 186 605 183 614 192 609 197 619 207 612 214 624 226|
  DC,Columbia,634,218,609 179 618 188 609 197 600 188|
  MD,Maryland,653,204,581 174 631 174 631 193 649 193 634 208 625 199 625 185 624 187 624 197 609 197 614 192 600 178 581 184|
  DE,Delaware,655,188,631 173 A 6 6 0 0 1 643 173 L 643 187 649 193 631 193|
  OH,Ohio,540,170,515 143 532 143 546 150 568 130 568 162 564 178 542 198 515 190|
  PA,Pennsylvania,609,148,568 130 585 114.5 585 122 639 122 654 137 642 149 653 161 643 173 A 6 6 0 0 0 631 173 V 174 H 568|
  NJ,New Jersey,656,172,642 149 654 137 664 147 659 152 665 158 665 181 651 181 643 173 653 161|
  NY,New York,636,106,585 114.6 595 105.6 595 88 609 93 627 93 627 76 648 57 666 57 666 149 686 149 685 150 665 150 666 149 639 122 585 122|
  CT,Connecticut,678,130,666 120 691 120 691 140 671 140 666 145|
  RI,Rhode Island,701,130,691 120 707 120 713 126 713 140 691 140|
  MA,Massachussets,691,109,666 97 708 97 712 93 719 100 713 106 728 121 734 115 729 110 725 114 729 110 734 115 728 121 718 131 707 120 666 120|
  VT,Vermont,676,67,666 57 692 57 682 97 666 97|
  NH,New Hampshire,696,85,692 57 708 57 708 97 682 97|
  ME,Maine,724,58,708 57 719 13 738 13 738 47 748 57 708 97|
  AK,Alaska,86,334,70 290 110 310 109 367 118 376 120 374 130 384 126 388 106 368 64 368 A 60 60 0 0 1 24 390 A 50 50 0 0 0 54 374 L 36 356 56 336 68 336 64 332 44 332 36 324 46 314 62 322 66 318 50 310|
  HI,Hawai'i,210,360,230 350 238 358 230 366 228 364 230 362 226 358 230 354 ZM 218 346 H 222 V 350 H 218 ZM 206 342 H 209 V 345 H 206 ZM 192 337 H 195 V 340 H 192
`
  .split("|")
  .map((line) => line.trim())
  .filter(Boolean)
  .map((line) => line.split(",")));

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
        d: `m${d}z`,
        // d: `M${d}Z`,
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

    if (!this.hasAttribute("no-abbreviations")) {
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
        : /^(?:(?:fill|stroke)(?:-width|-opacity)?|opacity|data-[\w-]+)$/.test(key)
          ? (s, v) => (v == null ? s.group.removeAttribute(key) : s.group.setAttribute(key, v))
          : /^class(list)?$/i.test(key)
            ? (s, v) => v && s.group.classList.toggle(v)
            : (s, v) => {
                let el = s.caps[key];
                if (v == null) return (el?.remove(), delete s.caps[key]);
                if (!el) {
                  el = s.caps[key] = document.createElement("div");
                  el.setAttribute(`data-${tagName}-${key}`, s.id);
                  el.style.cssText = `text-align:center;white-space:nowrap;font-size:var(--${tagName}-${key}-size, inherit);color:var(--${tagName}-${key}-color, inherit)`;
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
