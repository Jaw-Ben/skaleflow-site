/** Logo d'origine (PNG blanc) teinté via un masque, pour rester lisible sur fond clair. */
export default function Logo({ className = "bg-ink" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="SkaleFlow"
      className={`block h-9 aspect-[1178/252] ${className}`}
      style={{
        mask: "url(/logo/skaleflow-logo-white.png) center / contain no-repeat",
        WebkitMask: "url(/logo/skaleflow-logo-white.png) center / contain no-repeat",
      }}
    />
  );
}
