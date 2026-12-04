import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react';
import { BUSINESS, SERVICE_AREAS } from '@/lib/content';

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-page grid gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Rodas Premier Landscaping logo"
              width={52}
              height={52}
              className="h-12 w-auto object-contain"
            />
            <span className="font-display text-xl font-bold tracking-tight text-white">
              Rodas Premier Landscaping
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            {BUSINESS.blurb} Locally owned and operated, proudly serving Grand Rapids and the
            surrounding West Michigan communities.
          </p>
          <div className="mt-4 space-y-1 text-sm text-white/80">
            <a href={BUSINESS.phoneHref} className="flex min-h-[44px] items-center gap-2.5 hover:text-white">
              <Phone className="h-4 w-4 flex-shrink-0 text-gold-400" /> {BUSINESS.phone}
            </a>
            <a href={BUSINESS.emailHref} className="flex min-h-[44px] items-center gap-2.5 break-all hover:text-white">
              <Mail className="h-4 w-4 flex-shrink-0 text-gold-400" /> {BUSINESS.email}
            </a>
            <div className="flex min-h-[44px] items-center gap-2.5">
              <MapPin className="h-4 w-4 flex-shrink-0 text-gold-400" /> {BUSINESS.area}
            </div>
            <div className="flex min-h-[44px] items-center gap-2.5">
              <Clock className="h-4 w-4 flex-shrink-0 text-gold-400" /> {BUSINESS.hours}
            </div>
          </div>
          <a
            href={BUSINESS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Rodas Premier on Facebook (opens in a new tab)"
            className="mt-3 inline-flex h-11 w-11 items-center justify-center rounded border border-white/25 text-white transition-colors hover:bg-white hover:text-ink"
          >
            <Facebook className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-white">Services</h3>
          <ul className="mt-2 text-sm text-white/70">
            <li><Link href="/services#landscaping" className="flex min-h-[44px] items-center hover:text-white">Landscaping</Link></li>
            <li><Link href="/services#lawn-care" className="flex min-h-[44px] items-center hover:text-white">Lawn Care</Link></li>
            <li><Link href="/services#snow-removal" className="flex min-h-[44px] items-center hover:text-white">Snow Removal</Link></li>
            <li><Link href="/gallery" className="flex min-h-[44px] items-center hover:text-white">Our Work</Link></li>
            <li><Link href="/contact" className="flex min-h-[44px] items-center hover:text-white">Get a Free Quote</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-white">Service Area</h3>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 text-sm text-white/70">
            {SERVICE_AREAS.map((c) => (
              <li key={c}>
                <Link href="/service-area" className="flex min-h-[44px] items-center hover:text-white">{c}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.</p>
          <p className="inline-flex min-h-[44px] flex-wrap items-center justify-center gap-x-3">
            <Link href="/privacy" className="hover:text-white hover:underline">Privacy</Link>
            <a href="#" data-aa-cookie-settings hidden className="hover:text-white hover:underline">Cookie settings</a>
          </p>
          <p className="inline-flex min-h-[44px] items-center">
            Done by{' '}
            <a
              href="https://www.alignandacquire.com"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 underline-offset-2 hover:text-white hover:underline"
            >
              Align and Acquire
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
