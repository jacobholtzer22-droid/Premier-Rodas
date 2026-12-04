import type { Metadata } from 'next';
import Link from 'next/link';
import { Star } from 'lucide-react';
import { Section } from '@/components/Section';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import Photo from '@/components/Photo';
import { ABOUT_HIGHLIGHTS, BUSINESS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'About | Rodas Premier Landscaping',
  description:
    'Locally owned and operated, Rodas Premier Landscaping delivers premium, 5-star lawn care, landscaping, and snow removal across West Michigan.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/rodas-403.jpg"
        position="object-[50%_60%]"
        title={`${BUSINESS.tagline}.`}
        description="Rodas Premier is a locally owned, owner-operated company built on one idea: treat every property like it is our own. It shows in the crisp lines, the thorough cleanups, and how we communicate on every job."
      />

      {/* STORY */}
      <Section className="bg-paper">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h-section">
              A West Michigan crew that takes pride in the details.
            </h2>
            <p className="lead mt-4">
              We specialize in creating and maintaining beautiful lawns and landscapes that elevate
              the look of your home or business. From precision mowing and clean edging to garden
              design, planting, and seasonal cleanups, our experienced team brings care and
              consistency to everything we do.
            </p>
            <p className="mt-4 text-lg leading-[1.7] text-ink/75">
              And when winter arrives, we keep your property safe with efficient, reliable snow
              plowing and de-icing. One trusted crew in every season. Fully licensed, insured,
              and committed to earning your five-star review.
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              Work with us
            </Link>
          </div>
          <div>
            <Photo
              src="/images/gallery/rodas-025.jpg"
              alt="American flag over a freshly maintained lawn and landscaped bed at sunrise"
              aspect="aspect-[4/5]"
            />
          </div>
        </div>
      </Section>

      {/* HIGHLIGHTS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-page">
          <h2 className="h-section max-w-2xl">What sets us apart</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_HIGHLIGHTS.map((h) => (
              <div key={h.title} className="border-t-2 border-ink pt-5">
                <h3 className="h-sub !text-xl">{h.title}</h3>
                <p className="mt-3 text-base leading-[1.7] text-ink/75">{h.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE BANNER */}
      <Section className="bg-paper">
        <figure className="max-w-4xl">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" />
            ))}
          </div>
          <blockquote className="mt-5 font-display text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-4xl">
            “He was very conscientious with his work and did a thorough job like it was his own
            yard. Very professional and kind.”
          </blockquote>
          <figcaption className="mt-5 text-base font-semibold text-ink">
            Mary
          </figcaption>
        </figure>
      </Section>

      <CTASection />
    </>
  );
}
