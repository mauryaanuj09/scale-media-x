import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { jumpToHash } from "./jump";
import { Contact } from "./sections/Contact";
import { Demo } from "./sections/Demo";
import { Hero } from "./sections/Hero";
import { Industries } from "./sections/Industries";
import { Services } from "./sections/Services";
import { What } from "./sections/What";
import { Work } from "./sections/Work";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <a href="#what" className="sr-only focus:not-sr-only focus:fixed focus:z-60 focus:bg-paper focus:p-3">Skip to content</a>
    <Hero />
    <main>
      <What />
      <Services />
      <Work />
      <Industries />
      <Demo />
    </main>
    <Contact />
  </StrictMode>,
);

jumpToHash();
