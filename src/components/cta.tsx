import Link from "next/link";
import { routes } from "@/lib/site";

type CtaProps = {
  label?: string;
  href?: string;
  variant?: "wine" | "ivory";
  className?: string;
};

const variants = {
  wine: "bg-wine text-ivory",
  ivory: "bg-ivory text-wine",
};

/** Primary call to action. The arrow is hidden at rest and slides in on hover/focus. */
export function Cta({
  label = "Request an invitation",
  href = routes.invitation,
  variant = "wine",
  className = "",
}: CtaProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center px-7 py-[18px] ${variants[variant]} ${className}`}
    >
      <span className="eyebrow text-[11px] tracking-[0.24em] whitespace-nowrap">
        {label}
      </span>
      <CtaArrow />
    </Link>
  );
}

export function CtaArrow() {
  return (
    <span
      aria-hidden
      className="flex h-4 w-0 items-center overflow-hidden opacity-0 transition-[width,opacity,margin] duration-300 ease-out group-hover:ml-3 group-hover:w-4 group-hover:opacity-100 group-focus-visible:ml-3 group-focus-visible:w-4 group-focus-visible:opacity-100 motion-reduce:transition-none"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
        <path
          d="M2 8h12M10 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
