/*
 * A grid of tiles that shows a rows × cols rectangle.
 *
 *   const grid = createGrid(element, { maxRows, maxCols, rows, cols, draggable, onChange, onRelease });
 *   grid.set(rows, cols);
 *   grid.split(4);   // columns after the 4th turn orange; pass null to clear
 */
window.createGrid = function (host, options) {
  const { maxRows = 10, maxCols = 10, draggable = false, onChange, onRelease } = options;
  const SIZE = 10;
  const NS = "http://www.w3.org/2000/svg";
  let rows = options.rows || 1;
  let cols = options.cols || 1;
  let splitAt = null;

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${maxCols * SIZE} ${maxRows * SIZE}`);
  svg.setAttribute("class", draggable ? "grid draggable" : "grid");
  svg.setAttribute("role", "img");

  const tiles = [];
  for (let r = 0; r < maxRows; r++) {
    for (let c = 0; c < maxCols; c++) {
      const tile = document.createElementNS(NS, "rect");
      tile.setAttribute("x", c * SIZE + 0.6);
      tile.setAttribute("y", r * SIZE + 0.6);
      tile.setAttribute("width", SIZE - 1.2);
      tile.setAttribute("height", SIZE - 1.2);
      tile.setAttribute("rx", 1.5);
      svg.appendChild(tile);
      tiles.push({ tile, r, c });
    }
  }
  host.appendChild(svg);

  function draw() {
    for (const { tile, r, c } of tiles) {
      const on = r < rows && c < cols;
      tile.classList.toggle("on", on);
      tile.classList.toggle("second", on && splitAt !== null && c >= splitAt);
    }
    svg.setAttribute("aria-label", `${rows} rows of ${cols} tiles`);
  }

  function set(newRows, newCols) {
    rows = Math.min(maxRows, Math.max(1, newRows));
    cols = Math.min(maxCols, Math.max(1, newCols));
    draw();
    if (onChange) onChange(rows, cols);
  }

  if (draggable) {
    let dragging = false;
    const follow = (event) => {
      const box = svg.getBoundingClientRect();
      set(
        Math.ceil(((event.clientY - box.top) / box.height) * maxRows),
        Math.ceil(((event.clientX - box.left) / box.width) * maxCols)
      );
    };
    svg.addEventListener("pointerdown", (event) => {
      dragging = true;
      svg.setPointerCapture(event.pointerId);
      follow(event);
    });
    svg.addEventListener("pointermove", (event) => { if (dragging) follow(event); });
    svg.addEventListener("pointerup", () => {
      if (!dragging) return;
      dragging = false;
      if (onRelease) onRelease(rows, cols);
    });
    svg.addEventListener("pointercancel", () => { dragging = false; });
  }

  set(rows, cols);

  return {
    set,
    split(column) { splitAt = column; draw(); },
    get rows() { return rows; },
    get cols() { return cols; }
  };
};

/* A "− label +" control. Calls onStep(-1) or onStep(1). */
window.createStepper = function (host, onStep) {
  const wrap = document.createElement("div");
  wrap.className = "stepper";
  const less = document.createElement("button");
  const output = document.createElement("output");
  const more = document.createElement("button");
  less.type = more.type = "button";
  less.textContent = "−";
  more.textContent = "+";
  less.onclick = () => onStep(-1);
  more.onclick = () => onStep(1);
  wrap.append(less, output, more);
  host.appendChild(wrap);

  return {
    show(text, value, min, max) {
      output.textContent = text;
      less.disabled = value <= min;
      more.disabled = value >= max;
      less.setAttribute("aria-label", `Fewer than ${text}`);
      more.setAttribute("aria-label", `More than ${text}`);
    }
  };
};
