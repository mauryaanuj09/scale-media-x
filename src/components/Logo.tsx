/* The shapes are in public/assets/brand.js, shared with the form and demo pages. */
const { logo, mark } = (window as unknown as { BRAND: { logo: string; mark: string } }).BRAND;

export const Logo = ({ className = "", href = "#top", label = "Scale Media X, back to top" }: { className?: string; href?: string; label?: string }) => (
  <a href={href} aria-label={label} className={`block w-[180px] shrink-0 text-inherit lg:w-[230px] ${className}`} dangerouslySetInnerHTML={{ __html: logo }} />
);

export const Mark = ({ className = "" }: { className?: string }) => <span aria-hidden className={`inline-block ${className}`} dangerouslySetInnerHTML={{ __html: mark }} />;
