import Link from 'next/link';
import { Phone } from 'lucide-react';
import { BUSINESS } from '@/lib/content';

export default function CTASection() {
  return (
    <section className="bg-brand-700 py-16 text-white sm:py-24">
      <div className="container-page grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <h2 className="font-display text-[2rem] font-semibold leading-[1.08] tracking-[-0.025em] text-white sm:text-5xl">
            Got a yard that needs work? Tell us about it.
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-[1.7] text-white/90">
            Tear-outs, rock beds, lawn care or snow. Reach out for a free quote. We usually respond the same day.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
          <Link href="/contact" className="btn-light">
            Get a Free Quote
          </Link>
          <a href={BUSINESS.phoneHref} className="btn-ghost-light">
            <Phone className="mr-2 h-4 w-4" /> {BUSINESS.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
