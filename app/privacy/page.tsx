import type { Metadata } from 'next';
import { BUSINESS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Privacy Policy | Rodas Premier Landscaping',
  description: 'How Rodas Premier Landscaping handles the information you share on this website.',
};

export default function PrivacyPage() {
  return (
    <div className="container-page max-w-3xl pb-20 pt-32">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Privacy Policy</h1>
      <div className="mt-8 space-y-4 text-base leading-relaxed text-ink/80">
        <h2 className="pt-4 font-display text-2xl font-semibold tracking-tight">Who we are</h2>
        <p>
          This website belongs to {BUSINESS.legalName}. Questions about this page can go to us at{' '}
          <a href={BUSINESS.phoneHref} className="underline underline-offset-2">{BUSINESS.phone}</a> or{' '}
          <a href={BUSINESS.emailHref} className="underline underline-offset-2">{BUSINESS.email}</a>.
        </p>
        <h2 className="pt-4 font-display text-2xl font-semibold tracking-tight">What our contact form collects</h2>
        <p>
          When you send us a message, we collect the name, phone number, email address and message you type in. We use that only to reply to you about your request. We do not sell it.
        </p>
        <h2 className="pt-4 font-display text-2xl font-semibold tracking-tight">Cookies and analytics</h2>
        <p>
          We count visits to this site without cookies: we log the page viewed, the site that linked here, ad campaign tags and an approximate location (country, region and city), and we never store your IP address.
        </p>
        <p>
          If you click OK on the cookie banner, we also use PostHog to record how you use this site (clicks, scrolling and a replay of your visit, with anything you type hidden); you can change your choice at any time with the Cookie settings link at the bottom of every page, and if your browser sends a Global Privacy Control signal we leave this off.
        </p>
      </div>
    </div>
  );
}
