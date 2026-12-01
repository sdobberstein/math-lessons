/* Drawing fractions. */

/* A stacked fraction, as HTML. */
window.frac = (n, d) =>
  `<span class="frac" aria-label="${n} over ${d}"><span>${n}</span><span>${d}</span></span>`;

/* A bar cut into d equal pieces: n blue, then "more" orange. Returns HTML. */
window.bar = (n, d, more = 0) =>
  `<div class="bar" role="img" aria-label="${n}${more ? ` blue and ${more} orange` : ""} of ${d} equal pieces colored">` +
  Array.from({ length: d }, (_, i) => `<i${i < n ? ' class="on"' : i < n + more ? ' class="on second"' : ""}></i>`).join("") +
  "</div>";
