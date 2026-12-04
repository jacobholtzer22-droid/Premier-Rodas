import type { Metadata } from 'next';
import { Section } from '@/components/Section';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import GalleryGrid from '@/components/GalleryGrid';
import VideoShowcase from '@/components/VideoShowcase';
import VideoGallery from '@/components/VideoGallery';
import { Facebook } from 'lucide-react';
import { BUSINESS } from '@/lib/content';
import { GALLERY_IMAGES } from '@/lib/gallery';

export const metadata: Metadata = {
  title: 'Gallery — Our Work | Rodas Premier Landscaping',
  description:
    'See examples of our lawn care, landscaping, and snow removal work across Grand Rapids and West Michigan.',
};

// Tear-out, bush removal, rock, boulder and retaining wall photos lead the grid.
const FEATURED_FIRST = ['493', '492', '490', '491', '431', '435', '436', '433', '467'].map(
  (n) => `/images/gallery/rodas-${n}.jpg`,
);
const ORDERED_IMAGES = [
  ...FEATURED_FIRST.filter((f) => GALLERY_IMAGES.includes(f)),
  ...GALLERY_IMAGES.filter((f) => !FEATURED_FIRST.includes(f)),
];

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="See the difference for yourself."
        description="A look at real lawns, landscapes, and properties we care for across West Michigan. New photos are added as we wrap each project."
      />

      <Section>
        <GalleryGrid images={ORDERED_IMAGES} />
      </Section>

      <Section id="videos">
        <div className="max-w-2xl">
          <p className="eyebrow">Videos</p>
          <h2 className="h-section mt-3">Watch the crew at work.</h2>
          <p className="lead mt-4">Clips from real jobs around Grand Rapids. Tap any video to play.</p>
        </div>
        <div className="mt-10">
          <VideoGallery />
        </div>
        <div className="mt-12">
          <a
            href={BUSINESS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            <Facebook className="mr-2 h-4 w-4" aria-hidden="true" />
            See more of our work on Facebook
          </a>
        </div>
      </Section>

      <VideoShowcase />

      <CTASection />
    </>
  );
}
