import Image from 'next/image';
import { Section, SectionHeader } from '@/components/Section';

type Item =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; poster?: string };

const GROUPS: { label: string; items: [Item, Item] }[] = [
  {
    label: 'Lawn & Landscaping',
    items: [
      { type: 'video', src: '/videos/fb-10.mp4', poster: '/videos/fb-10.jpg' },
      { type: 'image', src: '/images/gallery/rodas-306.jpg', alt: 'Finished boulder and river rock bed with perennials around a backyard deck' },
    ],
  },
  {
    label: 'Fall Cleanups',
    items: [
      { type: 'image', src: '/images/gallery/rodas-122.jpg', alt: 'Crisp fall landscaping with red-leafed shrubs and stone edging' },
      { type: 'video', src: '/videos/fb-30.mp4', poster: '/videos/fb-30.jpg' },
    ],
  },
  {
    label: 'Snow Removal',
    items: [
      { type: 'video', src: '/videos/clip-03.mp4' },
      { type: 'video', src: '/videos/clip-04.mp4' },
    ],
  },
];

function Tile({ item }: { item: Item }) {
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-brand-950 shadow-soft ring-1 ring-brand-900/10">
      {item.type === 'image' ? (
        <Image
          src={item.src}
          alt={item.alt}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
          className="object-cover"
        />
      ) : (
        <video
          className="h-full w-full object-cover"
          src={item.src}
          poster={item.poster}
          controls
          muted
          playsInline
          preload={item.poster ? 'none' : 'metadata'}
          loop
        />
      )}
    </div>
  );
}

/**
 * Seasonal work showcase, grouped in three labeled pairs:
 * Lawn & Landscaping (one clip + one photo), Fall Cleanups (one clip + one photo),
 * Snow Removal (two clips). All clips are web-safe H.264. The lawn and fall tiles
 * use clips transcoded from Clay's Facebook page (fb-NN.mp4, see PHOTOS.md); the
 * full set lives in the Videos section on /gallery.
 */
export default function VideoShowcase() {
  return (
    <Section className="bg-cream">
      <SectionHeader
        eyebrow="See us in action"
        title="Real crews, real results."
        description="A look at our work across every season — lawn and landscaping, fall cleanups, and reliable snow removal."
        center
      />
      <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-6">
        {GROUPS.map((g) => (
          <div key={g.label}>
            <p className="mb-3 text-center text-sm font-semibold uppercase tracking-wider text-brand-700">
              {g.label}
            </p>
            <div className="grid grid-cols-2 gap-3">
              {g.items.map((item) => (
                <Tile key={item.src} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
