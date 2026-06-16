import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#reviews", label: "Review" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="Degas Coffee Beans home">
          <Image
            src="/logo_transparent.png"
            alt="Degas Coffee Beans"
            width={76}
            height={76}
            className="h-14 w-14 object-contain"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-zinc-200 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition hover:text-[#d8ad72]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden w-14 md:block" aria-hidden="true" />
      </div>
    </header>
  );
}
