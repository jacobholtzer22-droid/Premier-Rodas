'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { BUSINESS } from '@/lib/content';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/service-area', label: 'Service Area' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// Pages that do not start with a photo band need a solid header from the start.
const SOLID_ROUTES = ['/privacy'];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  // Close the menu whenever the route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Solid header after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes; lock page scroll while the panel is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const solid = scrolled || SOLID_ROUTES.includes(pathname);
  const linkColor = solid ? 'text-ink/80 hover:text-brand-700' : 'text-white/90 hover:text-white';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        solid ? 'border-b border-ink/10 bg-paper' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Rodas Premier Landscaping logo"
            width={48}
            height={60}
            className="h-10 w-auto object-contain md:h-12"
            priority
          />
          <span
            className={`font-display text-lg font-bold leading-none tracking-tight md:text-xl ${
              solid ? 'text-ink' : 'text-white'
            }`}
          >
            Rodas Premier
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? 'page' : undefined}
              className={`text-[15px] font-medium transition-colors ${linkColor} ${
                isActive(l.href)
                  ? `underline decoration-gold-400 decoration-2 underline-offset-8`
                  : ''
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className={`inline-flex items-center gap-2 text-[15px] font-semibold ${linkColor}`}
          >
            <Phone className="h-4 w-4" />
            {BUSINESS.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex min-h-[44px] items-center rounded bg-brand-700 px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-800"
          >
            Free Quote
          </Link>
        </div>

        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`grid h-11 w-11 place-items-center rounded lg:hidden ${
            solid ? 'text-ink' : 'text-white'
          }`}
          onClick={() => setOpen((v) => !v)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
          {/* Outside tap closes */}
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-ink/70"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex h-full w-[88%] max-w-sm flex-col bg-paper px-6 pb-8 pt-4">
            <div className="flex h-12 items-center justify-between">
              <span className="font-display text-lg font-bold text-ink">Rodas Premier</span>
              <button
                aria-label="Close menu"
                className="grid h-11 w-11 place-items-center rounded text-ink"
                onClick={() => setOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="mt-4 flex flex-1 flex-col overflow-y-auto" aria-label="Mobile">
              {NAV_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`flex min-h-[56px] items-center border-b border-ink/10 font-display text-2xl font-semibold tracking-tight ${
                    isActive(l.href) ? 'text-brand-700' : 'text-ink'
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 grid gap-3">
              <Link href="/contact" onClick={() => setOpen(false)} className="btn-primary">
                Free Quote
              </Link>
              <a href={BUSINESS.phoneHref} className="btn-outline">
                <Phone className="mr-2 h-4 w-4" /> {BUSINESS.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
