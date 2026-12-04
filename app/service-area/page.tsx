import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Section } from '@/components/Section';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import { SERVICE_AREAS, BUSINESS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Service Area | Rodas Premier Landscaping, Grand Rapids & West Michigan',
  description:
    'Rodas Premier Landscaping proudly serves Grand Rapids, East Grand Rapids, Walker, Wyoming, Plainfield, and Rockford, MI, and the surrounding areas.',
};

export default function ServiceAreaPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/rodas-124.jpg"
        position="object-[50%_70%]"
        title="Serving West Michigan."
        description="Based in the Grand Rapids area, we work for homeowners and businesses in the communities around it. Do not see your town? Reach out, we are often able to help nearby."
      />

      <Section className="bg-paper">
        <ul className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_AREAS.map((c) => (
            <li key={c} className="border-t border-ink/15 py-5">
              <p className="font-display text-2xl font-semibold tracking-tight text-ink">{c}, MI</p>
              <p className="mt-1 text-sm text-ink/70">Landscaping, lawn care and snow</p>
            </li>
          ))}
        </ul>

        <div className="mt-14 border-t border-ink/15 pt-10">
          <h2 className="h-sub">Not sure if we cover your area?</h2>
          <p className="mt-2 max-w-xl text-base text-ink/75">
            Give us a call or send a quick message. We will let you know right away and get you a free quote.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-primary">
              Get a Free Quote
            </Link>
            <a href={BUSINESS.phoneHref} className="btn-outline">
              <Phone className="mr-2 h-4 w-4" /> {BUSINESS.phone}
            </a>
          </div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
