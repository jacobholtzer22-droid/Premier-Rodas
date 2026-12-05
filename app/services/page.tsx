import type { Metadata } from 'next';
import Link from 'next/link';
import { Section } from '@/components/Section';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { SERVICES } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Services: Landscaping, Lawn Maintenance & Snow Removal | Rodas Premier Landscaping',
  description:
    'Landscaping, weekly lawn maintenance, and snow and ice management for residential and commercial properties across Grand Rapids and West Michigan.',
};

const TEAROUT_PHOTOS = [
  { src: '/images/gallery/rodas-490.jpg', alt: 'Overgrown brush and shrubs on a slope before clearing' },
  { src: '/images/gallery/rodas-435.jpg', alt: 'Cleared yard edge behind a garage with cut brush and hostas left in place' },
  { src: '/images/gallery/rodas-491.jpg', alt: 'New planting bed with young shrubs and fresh mulch beside a deck walkway' },
  { src: '/images/gallery/rodas-493.jpg', alt: 'Finished boulder and river rock bed with perennials along a backyard deck' },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/rodas-118.jpg"
        position="object-[50%_60%]"
        title="Landscaping, lawn care and snow."
        description="One local crew keeping residential and commercial properties looking their best, every season."
      />

      {SERVICES.map((s, i) => {
        const reversed = i % 2 === 1;
        return (
          <Section key={s.slug} id={s.slug} className={reversed ? 'bg-white' : 'bg-paper'}>
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <Photo
                  src={s.image!}
                  alt={s.imageAlt ?? s.title}
                  aspect="aspect-[4/3]"
                  sizes="(max-width: 1024px) 100vw, 600px"
                  position={s.slug === 'snow-removal' ? 'object-[50%_60%]' : 'object-center'}
                />
              </div>
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                <h2 className="h-section">{s.title}</h2>
                <p className="lead mt-4">{s.long}</p>
                <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="border-t border-ink/10 py-3 text-base text-ink/80">
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-primary mt-8">
                  Request a quote
                </Link>
              </div>
            </div>
          </Section>
        );
      })}

      <section className="bg-ink py-16 text-white sm:py-24">
        <div className="container-page">
          <h2 className="h-section max-w-2xl !text-white">Tear-outs and rebuilt beds.</h2>
          <p className="mt-4 max-w-xl text-lg leading-[1.7] text-white/85">
            Overgrown beds cleared, old shrubs pulled out, and the space rebuilt to last.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {TEAROUT_PHOTOS.map((p) => (
              <Photo key={p.src} src={p.src} alt={p.alt} aspect="aspect-[4/5]" sizes="(max-width: 1024px) 50vw, 25vw" />
            ))}
          </div>
          <Link href="/gallery" className="btn-ghost-light mt-8">
            See more of our work
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
