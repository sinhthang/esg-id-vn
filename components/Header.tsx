import Link from "next/link";
import Logo from "./Logo";

const NAV_LINKS = [
  { href: "/chuyen-gia", label: "Chuyên gia" },
  { href: "/dich-vu-chung-nhan", label: "Dịch vụ chứng nhận" },
  { href: "/lien-he", label: "Liên hệ" },
];

export default function Header() {
  return (
    <header className="border-b border-border bg-paper-light/95 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[14px] text-text-secondary hover:text-ink transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/chuyen-gia"
          className="text-[14px] font-medium bg-ink text-paper-light px-4 py-2 rounded-md hover:bg-ink-mid transition-colors"
        >
          Tìm chuyên gia
        </Link>
      </div>
    </header>
  );
}
