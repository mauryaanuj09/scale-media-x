import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Contact } from "./sections/Contact";
import { Projects, WorkHeader } from "./sections/Projects";

/* The page work.html. */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:z-60 focus:bg-paper focus:p-3">Skip to the projects</a>
    <WorkHeader />
    <main id="projects"><Projects /></main>
    <Contact />
  </StrictMode>,
);

// The browser looks for the #project in the address before React has drawn it, so go there once it is on the page.
const jump = () => {
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (el) el.scrollIntoView({ behavior: "instant" });
  else if (!document.getElementById("projects")) requestAnimationFrame(jump);
};
if (location.hash) requestAnimationFrame(jump);
