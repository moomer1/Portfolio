'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NavLink = ({ href, label }: { href: string; label: string }) => {
  const pathname = usePathname();
  const active = pathname === href || (href !== '/' && pathname.startsWith(href));
  return (
    <Link
      href={href}
      className={`px-3 py-2 rounded-xl transition hover:bg-gray-100 ${active ? 'bg-gray-100' : ''}`}
    >
      {label}
    </Link>
  );
};

export function Header() {
  return (
    <header className="border-b">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="font-semibold text-lg">
          <span className="text-usc-cardinal">Sean</span> <span className="text-usc-gold">Salvador</span>
        </Link>
        <nav className="flex gap-2">
          <NavLink href="/" label="Home" />
          <NavLink href="/projects" label="Projects" />
          <NavLink href="/experience" label="Experience" />
          <NavLink href="/blog" label="Blog" />
          <NavLink href="/contact" label="Contact" />
        </nav>
      </div>
    </header>
  );
}
