import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { jumpToHash } from "./jump";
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

jumpToHash();
