import type { ReactNode } from "react";

/* Brand button: thick outline and solid shadow (styles in index.css). It presses into its shadow on hover. */
export function HoverButton({ href, children, tone = "yellow", type, disabled, external }: {
  href?: string; children: ReactNode; tone?: "yellow" | "blue"; type?: "submit" | "button"; disabled?: boolean; external?: boolean;
}) {
  const className = `brand-btn group ${tone === "blue" ? "is-blue" : ""}`;
  const inner = <>{children}<svg viewBox="0 0 20 20" aria-hidden className="size-4 fill-none stroke-current stroke-[2.6] transition-transform duration-300 ease-out-soft group-hover:translate-x-1"><path d="M3 10h13M11 5l5 5-5 5" /></svg></>;
  return href
    ? <a href={href} className={className} {...(external && { target: "_blank", rel: "noopener" })}>{inner}</a>
    : <button type={type ?? "button"} disabled={disabled} className={className}>{inner}</button>;
}
