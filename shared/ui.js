/* Small helpers shared by the lessons. Load after lessons.js. */

window.$ = (id) => document.getElementById(id);
window.plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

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

/*
 * A row of buttons where one can be picked. Replaces whatever is in the host.
 * options are values, or { label, value }. Calls onPick(value).
 */
window.createChoices = function (host, options, onPick, selected) {
  const buttons = options.map((option) => {
    const { label, value } = typeof option === "object" ? option : { label: option, value: option };
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(value === selected));
    button.addEventListener("click", () => {
      buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      onPick(value);
    });
    return button;
  });
  host.replaceChildren(...buttons);
};

/* Shows a message under an activity. good = true turns it green. */
window.say = function (id, message, good = false) {
  $(id).textContent = message;
  $(id).classList.toggle("good", good);
};

/* Fills <nav id="lesson-nav"> with links to the lessons before and after this one. */
window.lessonNav = function (id) {
  const nav = $("lesson-nav");
  const here = LESSONS.find((lesson) => lesson.id === id);
  const row = (heading, lessons) => {
    if (!lessons.length) return;
    const line = document.createElement("p");
    line.append(`${heading}: `);
    lessons.forEach((lesson, i) => {
      if (i) line.append(", ");
      if (!lesson.ready) return line.append(`${lesson.title} (coming soon)`);
      const link = document.createElement("a");
      link.href = `../${lesson.id}/index.html`;
      link.textContent = lesson.title;
      line.append(link);
    });
    nav.append(line);
  };
  row("Builds on", LESSONS.filter((lesson) => here.needs.includes(lesson.id)));
  row("Try next", LESSONS.filter((lesson) => lesson.needs.includes(id)));
  const home = document.createElement("a");
  home.href = "../../index.html";
  home.textContent = "← Back to the lesson map";
  nav.append(home);
};
