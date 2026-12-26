type LogoMarkProps = {
  className?: string;
  accent?: boolean;
};

/**
 * Geometric mark derived from the lowercase "e": an open engineered arc,
 * a horizontal datum line and a single connection node.
 */
export function LogoMark({ className = "h-7 w-7", accent = false }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M25.5 16A9.5 9.5 0 1 0 10.1 22.7"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M6 16H25.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <rect
        x="23"
        y="13.5"
        width="5"
        height="5"
        className={accent ? "fill-electric" : "fill-current"}
      />
    </svg>
  );
}
