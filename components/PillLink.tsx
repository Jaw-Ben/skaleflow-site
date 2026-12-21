import type { ComponentProps } from "react";

const tones = {
  primary: "bg-primary text-text-inverted hover:bg-primary-dark",
  outline: "bg-surface text-text border border-line hover:border-primary",
  white: "bg-white text-text hover:bg-panel",
};

const arrows = {
  primary: "bg-white text-primary",
  outline: "bg-panel text-primary",
  white: "bg-primary text-white",
};

type Props = ComponentProps<"a"> & { tone?: keyof typeof tones; arrow?: boolean };

export default function PillLink({
  tone = "primary",
  arrow = true,
  className = "",
  children,
  ...props
}: Props) {
  return (
    <a
      {...props}
      className={`group inline-flex items-center justify-between gap-4 rounded-full font-medium transition-colors ${
        arrow ? "py-2 pl-6 pr-2" : "px-6 py-3.5"
      } ${tones[tone]} ${className}`}
    >
      {children}
      {arrow && (
        <span
          aria-hidden="true"
          className={`grid size-9 shrink-0 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 ${arrows[tone]}`}
        >
          <ArrowIcon />
        </span>
      )}
    </a>
  );
}

export function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
