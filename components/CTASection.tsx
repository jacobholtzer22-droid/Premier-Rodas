import Link from 'next/link';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/lib/content';

export default function CTASection() {
  return (
    <section className="bg-brand-700 py-16 text-white sm:py-24">
      <div className="container-page grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Your property, looked after every season.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-[1.7] text-white/90">
            Landscaping, lawn maintenance, and snow and ice management for homes and businesses. Reach out for a free estimate. We usually respond the same day.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link href="/contact" className="btn-light">
            Request a Free Estimate
          </Link>
          <a href={BUSINESS.phoneHref} className="btn-ghost-light">
            <Phone className="mr-2 h-4 w-4" /> {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
