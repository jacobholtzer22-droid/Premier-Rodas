import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Section } from '@/components/Section';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { SERVICES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services — Lawn Care, Landscaping & Snow Removal | Rodas Premier Landscaping',
  description:
    'Premium lawn care, landscaping, and snow removal services across Grand Rapids and West Michigan.',
};

const TEAROUT_PHOTOS = [
  { src: '/images/gallery/rodas-490.jpg', alt: 'Overgrown brush and shrubs on a slope before clearing' },
  { src: '/images/gallery/rodas-435.jpg', alt: 'Cleared yard edge behind a garage with cut brush and hostas left in place' },
  { src: '/images/gallery/rodas-491.jpg', alt: 'New planting bed with young shrubs and fresh mulch beside a deck walkway' },
  { src: '/images/gallery/rodas-431.jpg', alt: 'Timber retaining wall along a concrete patio beside a home' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Premium care for every season."
        description="One trusted, local crew for the work that keeps your property looking its best — spring, summer, fall, and through every Michigan winter."
      />

      {/* SERVICE BLOCKS */}
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        const reversed = i % 2 === 1;
        return (
          <Section key={s.slug} id={s.slug} className={i % 2 === 1 ? 'bg-cream' : ''}>
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className={reversed ? 'lg:order-2' : ''}>
                <div className="inline-grid h-12 w-12 place-items-center rounded-xl bg-brand-gradient text-white">
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="h-section mt-5">{s.title}</h2>
                <p className="lead mt-4">{s.long}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink/75">
                      <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-brand-100 text-brand-700">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-primary mt-8">
                  Request a quote <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
              <div className={reversed ? 'lg:order-1' : ''}>
                <Photo src={s.image!} alt={s.imageAlt ?? s.title} aspect="aspect-[4/3]" />
              </div>
            </div>
          </Section>
        );
      })}

      {/* RECENT TEAR-OUT / ROCK WORK */}
      <Section className="bg-cream">
        <div className="max-w-2xl">
          <p className="eyebrow">Recent work</p>
          <h2 className="h-section mt-3">Tear-outs, rock beds and retaining walls.</h2>
          <p className="lead mt-4">
            Overgrown beds cleared, old shrubs pulled out, and the space rebuilt to last.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TEAROUT_PHOTOS.map((p) => (
            <Photo key={p.src} src={p.src} alt={p.alt} aspect="aspect-[4/5]" sizes="(max-width: 1024px) 50vw, 25vw" />
          ))}
        </div>
        <div className="mt-8">
          <Link href="/gallery" className="btn-outline">
            See more of our work <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
