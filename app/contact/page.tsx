import type { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, Facebook } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import PageHero from '@/components/PageHero';
import { BUSINESS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Contact | Rodas Premier Landscaping, Free Quotes',
  description:
    'Get a free quote for lawn care, landscaping, or snow removal in Grand Rapids and West Michigan. Call (616) 337-8944 or send us a message.',
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/rodas-473.jpg"
        position="object-[50%_65%]"
        title="Let's get you a free quote."
        description="Tell us about your property and what you need. We usually respond the same day, and there is never any obligation."
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-5 lg:items-start">
          {/* Details */}
          <div className="lg:col-span-2">
            <h2 className="h-sub">Get in touch</h2>
            <p className="mt-2 text-base text-ink/75">
              Prefer to talk it through? Reach us directly any of these ways.
            </p>

            <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10 [&>li]:py-4">
              <ContactRow icon={Phone} label="Phone" value={BUSINESS.phone} href={BUSINESS.phoneHref} />
              <ContactRow icon={Mail} label="Email" value={BUSINESS.email} href={BUSINESS.emailHref} />
              <ContactRow icon={MapPin} label="Service area" value={BUSINESS.area} />
              <ContactRow icon={Clock} label="Hours" value={BUSINESS.hours} />
              <ContactRow
                icon={Facebook}
                label="Facebook"
                value="Rodas Premier Lawn & Snow Services"
                href={BUSINESS.facebook}
                external
              />
            </ul>

            <div className="mt-10 border-l-4 border-gold-400 bg-white p-6">
              <p className="h-sub">Need it handled fast?</p>
              <p className="mt-1 text-base text-ink/75">Call us directly for the quickest response.</p>
              <a href={BUSINESS.phoneHref} className="btn-primary mt-4">
                <Phone className="mr-2 h-4 w-4" /> {BUSINESS.phone}
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const inner = (
    <>
      <Icon className="mt-1 h-5 w-5 flex-shrink-0 text-brand-700" aria-hidden="true" />
      <span>
        <span className="block text-sm text-ink/65">{label}</span>
        <span className="mt-0.5 block text-base font-medium text-ink">{value}</span>
      </span>
    </>
  );

  return (
    <li>
      {href ? (
        <a
          href={href}
          className="flex min-h-[44px] items-start gap-4 transition hover:text-brand-700"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {inner}
        </a>
      ) : (
        <div className="flex items-start gap-4">{inner}</div>
      )}
    </li>
  );
}
