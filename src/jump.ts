/* The browser looks for the #section in the address before React has drawn it, so go there once it is on the page. */
export function jumpToHash() {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!location.hash || (entry && entry.type !== "navigate")) return; // after a refresh or Back, the browser returns to where the visitor was
  const id = location.hash.slice(1);
  let moved = false;
  for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) addEventListener(type, () => { moved = true; }, { once: true, passive: true });
  const jump = () => {
    if (moved) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "instant" });
    else if (!document.getElementById("contact")) requestAnimationFrame(jump); // the footer is drawn last: without it the page is not there yet
  };
  requestAnimationFrame(jump);
  document.fonts.ready.then(() => requestAnimationFrame(jump)); // the real fonts change the heights above it
}
