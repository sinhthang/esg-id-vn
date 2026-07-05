import Link from "next/link";

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="4" fill="#0B3D33" />
        <path
          d="M8 14 L12 18 L20 9"
          stroke="#3FA88A"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-display text-[19px] text-ink tracking-tight">
        esg<span className="text-jade">.</span>id.vn
      </span>
    </Link>
  );
}
