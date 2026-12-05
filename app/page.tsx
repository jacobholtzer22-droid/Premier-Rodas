import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { Star, Phone } from 'lucide-react';
import CTASection from '@/components/CTASection';
import VideoRail from '@/components/VideoRail';
import Photo from '@/components/Photo';
import { SERVICES, TESTIMONIALS, SERVICE_AREAS, BUSINESS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Landscaping, Lawn Maintenance & Snow Removal in Grand Rapids, MI | Rodas Premier',
  description:
    'Full-service landscaping, weekly lawn maintenance and snow and ice management for residential and commercial properties in Grand Rapids and West Michigan. Locally owned, licensed and insured.',
};

const HERO_REVIEW = {
  name: 'Rodger Garrison',
  quote:
    'Rodas Premier Lawn and Snow Service is a reliable, consistent team that will more than meet your expectations.',
};

const HERO_BADGES = ['Locally Owned', 'Licensed & Insured', 'Residential & Commercial'];

const TRUST = [
  'Landscaping',
  'Lawn maintenance',
  'Snow & ice management',
  '100% recommended on Facebook (10 reviews)',
];

type Project = { src: string; alt: string; caption: string; pos?: string };

const BIG: Project = {
  src: '/images/gallery/rodas-118.jpg',
  alt: 'Light grey river rock bed along the front steps of a porch with flowering shrubs',
  caption: 'River rock bed along a front porch',
};
const TALL: Project[] = [
  {
    src: '/images/gallery/rodas-493.jpg',
    alt: 'Finished boulder and river rock bed with perennials along a backyard deck',
    caption: 'Boulder and river rock bed along a deck',
    pos: 'object-[50%_90%]',
  },
  {
    src: '/images/gallery/rodas-416.jpg',
    alt: 'Stand-on mower on a striped lawn in front of an office building',
    caption: 'Weekly mowing at a commercial property',
  },
];
const ROW2: Project[] = [
  {
    src: '/images/gallery/rodas-475.jpg',
    alt: 'Fresh red mulch bed with shrubs and an ornamental tree at the end of a driveway',
    caption: 'Fresh mulch and bed maintenance',
  },
  {
    src: '/images/gallery/rodas-465.jpg',
    alt: 'Crew member vacuuming a large pile of leaves into a truck at the curb',
    caption: 'Fall leaf cleanup and haul-away',
  },
  {
    src: '/images/gallery/rodas-277.jpg',
    alt: 'Rodas Premier plow truck clearing a snow-covered street between townhomes at night',
    caption: 'Snow plowing for a townhome community',
    pos: 'object-[50%_72%]',
  },
];

function ProjectCard({
  p,
  imgClass,
  sizes,
}: {
  p: Project;
  imgClass: string;
  sizes: string;
}) {
  return (
    <Link href="/gallery" className="group block">
      <div className={`relative w-full overflow-hidden rounded bg-white/10 ${imgClass}`}>
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes={sizes}
          className={`object-cover ${p.pos ?? 'object-center'} transition duration-500 group-hover:scale-[1.03]`}
        />
      </div>
      <p className="mt-3 text-base text-white/90 group-hover:text-white">{p.caption}</p>
    </Link>
  );
}

export default function HomePage() {
  const [big, ...rest] = TESTIMONIALS;
  return (
    <>
      {/* 1. HERO */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white">
        <Image
          src="/images/gallery/rodas-404.jpg"
          alt="Finished mulch bed with boulders and steel edging beside a brick and siding home"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="-z-20 object-cover object-[50%_75%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/95 via-ink/45 to-ink/60" />
        <div className="container-page pb-10 pt-32 sm:pb-14">
          <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <h1 className="max-w-3xl font-display text-[2.75rem] font-bold leading-[1] tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.75rem]">
                Your Property. Our Priority. Every Season.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-[1.65] text-white/90">
                From professional landscaping and weekly lawn maintenance to dependable snow and ice
                management, we keep residential and commercial properties looking their best
                year-round throughout Grand Rapids and surrounding areas.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary !bg-white !text-ink hover:!bg-paper">
                  Request a Free Estimate
                </Link>
                <a href={BUSINESS.phoneHref} className="btn-ghost-light">
                  <Phone className="mr-2 h-4 w-4" /> {BUSINESS.phone}
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] font-semibold text-white">
                {HERO_BADGES.map((b, i) => (
                  <li key={b} className="flex items-center gap-x-3">
                    {i > 0 && <span aria-hidden="true" className="text-gold-400">|</span>}
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="rounded-md border border-white/25 bg-ink/45 p-6 backdrop-blur-md lg:justify-self-end lg:max-w-sm">
              <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-3 text-base leading-[1.6] text-white">
                &ldquo;{HERO_REVIEW.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-white">
                {HERO_REVIEW.name}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="border-b border-ink/10 bg-paper">
        <ul className="container-page grid gap-x-8 gap-y-2 py-5 text-[15px] font-medium text-ink/80 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-between">
          {TRUST.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      {/* 3. RECENT WORK */}
      <section className="bg-ink py-16 text-white sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="h-section !text-white">Recent work</h2>
            <Link
              href="/gallery"
              className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-white underline decoration-gold-400 decoration-2 underline-offset-8 hover:text-gold-300"
            >
              See all photos and videos
            </Link>
          </div>

          <div className="mt-10 grid gap-x-5 gap-y-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ProjectCard p={BIG} imgClass="aspect-[4/3] lg:aspect-auto lg:h-[560px]" sizes="(max-width: 1024px) 100vw, 600px" />
            </div>
            {TALL.map((p) => (
              <div key={p.src} className="lg:col-span-3">
                <ProjectCard p={p} imgClass="aspect-[3/4] lg:aspect-auto lg:h-[560px]" sizes="(max-width: 1024px) 100vw, 300px" />
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-x-5 gap-y-8 md:grid-cols-3">
            {ROW2.map((p) => (
              <ProjectCard key={p.src} p={p} imgClass="aspect-[4/3]" sizes="(max-width: 768px) 100vw, 400px" />
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-page">
          <h2 className="h-section max-w-xl">What we do</h2>
          <div className="mt-12 space-y-16 sm:space-y-24">
            {SERVICES.map((s, i) => (
              <div
                key={s.slug}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <div className={`lg:col-span-7 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <Photo
                    src={s.image!}
                    alt={s.imageAlt ?? s.title}
                    aspect="aspect-[4/3] lg:aspect-[3/2]"
                    sizes="(max-width: 1024px) 100vw, 700px"
                    position={s.slug === 'snow-removal' ? 'object-[50%_60%]' : 'object-center'}
                  />
                </div>
                <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-lg leading-[1.7] text-ink/75">{s.short}</p>
                  <Link
                    href={`/services#${s.slug}`}
                    className="mt-6 inline-flex min-h-[44px] items-center text-[15px] font-semibold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-8 hover:text-brand-800"
                  >
                    See what&apos;s included
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. VIDEOS */}
      <section className="border-t border-ink/10 bg-paper py-16 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="h-section max-w-xl">Watch the crew work</h2>
            <Link
              href="/gallery#videos"
              className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-8 hover:text-brand-800"
            >
              All videos
            </Link>
          </div>
          <div className="mt-10">
            <VideoRail />
          </div>
        </div>
      </section>

      {/* 6. REVIEWS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-gold-400 text-gold-400" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-6 font-display text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink sm:text-4xl">
              &ldquo;{big.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 text-base font-semibold text-ink">{big.name}</figcaption>
          </figure>
          <div className="space-y-8 lg:col-span-5 lg:border-l lg:border-ink/10 lg:pl-12">
            {rest.map((t) => (
              <figure key={t.name} className="border-t border-ink/10 pt-6 first:border-t-0 first:pt-0">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-400 text-gold-400" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="mt-3 text-base leading-[1.7] text-ink/80">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm font-semibold text-ink">{t.name}</figcaption>
              </figure>
            ))}
            <Link
              href="/reviews"
              className="inline-flex min-h-[44px] items-center text-[15px] font-semibold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-8 hover:text-brand-800"
            >
              Read all reviews
            </Link>
          </div>
        </div>
      </section>

      {/* 7. SERVICE AREA */}
      <section className="bg-paper py-16 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="h-section">Where we work</h2>
            <p className="lead mt-4 max-w-md">
              Based in Grand Rapids. Not on the list? Call us, we are often able to help nearby.
            </p>
            <Link
              href="/service-area"
              className="mt-6 inline-flex min-h-[44px] items-center text-[15px] font-semibold text-brand-700 underline decoration-gold-400 decoration-2 underline-offset-8 hover:text-brand-800"
            >
              Service area details
            </Link>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {SERVICE_AREAS.map((c) => (
              <li
                key={c}
                className="border-t border-ink/15 py-4 font-display text-2xl font-semibold tracking-tight text-ink"
              >
                {c}
              </li>
            ))}
            <li className="border-t border-ink/15 py-4 font-display text-2xl font-semibold tracking-tight text-ink/60 sm:col-span-2">
              and nearby
            </li>
          </ul>
        </div>
      </section>

      {/* 8. CTA */}
      <CTASection />
    </>
  );
}
