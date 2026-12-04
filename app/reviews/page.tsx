import type { Metadata } from 'next';
import { Star } from 'lucide-react';
import { Section } from '@/components/Section';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import { TESTIMONIALS, BUSINESS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Reviews | Rodas Premier Landscaping',
  description:
    'Read what our customers across Grand Rapids and West Michigan say about Rodas Premier Landscaping.',
};

function Stars({ size = 'h-4 w-4' }: { size?: string }) {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {[...Array(5)].map((_, j) => (
        <Star key={j} className={`${size} fill-gold-400 text-gold-400`} aria-hidden="true" />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/rodas-474.jpg"
        position="object-[50%_60%]"
        title="What our customers say."
        description="100% recommended on Facebook (10 reviews)."
      />

      <Section className="bg-paper">
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <figure key={i} className={`border-t border-ink/15 pt-6 ${i === 0 ? 'md:col-span-2' : ''}`}>
              <Stars size={i === 0 ? 'h-5 w-5' : 'h-4 w-4'} />
              <blockquote
                className={
                  i === 0
                    ? 'mt-5 max-w-4xl font-display text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-4xl'
                    : 'mt-4 text-lg leading-[1.7] text-ink/85'
                }
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-semibold text-ink">{t.name}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 border-t border-ink/15 pt-10">
          <h2 className="h-sub">Worked with us recently?</h2>
          <p className="mt-2 max-w-xl text-base text-ink/75">
            We would love to hear how we did. A quick review helps other neighbors find a crew they can trust.
          </p>
          <a href={BUSINESS.phoneHref} className="btn-outline mt-5">
            Call {BUSINESS.phone}
          </a>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
