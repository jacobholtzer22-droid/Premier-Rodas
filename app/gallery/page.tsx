import type { Metadata } from 'next';
import { Section } from '@/components/Section';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import GalleryGrid from '@/components/GalleryGrid';
import VideoShowcase from '@/components/VideoShowcase';
import VideoGallery from '@/components/VideoGallery';
import { Facebook } from 'lucide-react';
import { BUSINESS } from '@/lib/content';
import { GALLERY_GROUPS } from '@/lib/galleryGroups';

export const metadata: Metadata = {
  title: 'Gallery: Our Work | Rodas Premier Landscaping',
  description:
    'See examples of our lawn care, landscaping, and snow removal work across Grand Rapids and West Michigan.',
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        image="/images/gallery/rodas-118.jpg"
        position="object-[50%_60%]"
        title="See the work."
        description="Landscaping, lawn maintenance, cleanups and snow work from residential and commercial properties across West Michigan, sorted by type of job."
      />

      <Section className="bg-paper">
        <GalleryGrid groups={GALLERY_GROUPS} />
      </Section>

      <Section id="videos">
        <div className="max-w-2xl">
          <h2 className="h-section">Watch the crew at work.</h2>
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
