import Link from "next/link";

export default function BrandWordmark({
  light = false,
  onClick,
}: {
  light?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="CaterPro home"
      className={`brand-wordmark ${light ? "text-ivory" : "text-emerald-deep"}`}
    >
      <svg viewBox="0 0 28 28" width="26" height="26" fill="none" aria-hidden="true">
        <path d="M3 21h22M5 19a9 9 0 0 1 18 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12 8h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="14" cy="5.5" r="1.6" fill="#e9a23b" />
      </svg>
      <span>Cater<span className="font-normal italic text-saffron">Pro</span></span>
    </Link>
  );
}
