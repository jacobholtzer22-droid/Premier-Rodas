import Image from 'next/image';
import { Section } from '@/components/Section';
import VideoTile from '@/components/VideoTile';

type Item =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; poster?: string; label: string };

const GROUPS: { label: string; items: [Item, Item] }[] = [
  {
    label: 'Lawn & Landscaping',
    items: [
      { type: 'video', src: '/videos/job-05.mp4', poster: '/videos/job-05.jpg', label: 'Lawn and landscaping clip' },
      { type: 'image', src: '/images/gallery/rodas-306.jpg', alt: 'Finished boulder and river rock bed with perennials around a backyard deck' },
    ],
  },
  {
    label: 'Fall Cleanups',
    items: [
      { type: 'image', src: '/images/gallery/rodas-122.jpg', alt: 'Crisp fall landscaping with red-leafed shrubs and stone edging' },
      { type: 'video', src: '/videos/fb-30.mp4', poster: '/videos/fb-30.jpg', label: 'Fall cleanup clip' },
    ],
  },
  {
    label: 'Snow Removal',
    items: [
      { type: 'video', src: '/videos/clip-03.mp4', poster: '/videos/clip-03.jpg', label: 'Snow removal clip 1' },
      { type: 'video', src: '/videos/clip-04.mp4', poster: '/videos/clip-04.jpg', label: 'Snow removal clip 2' },
    ],
  },
];

function Tile({ item }: { item: Item }) {
  if (item.type === 'video') {
    return <VideoTile src={item.src} poster={item.poster} label={item.label} className="aspect-[9/16]" />;
  }
  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded bg-ink">
      <Image
        src={item.src}
        alt={item.alt}
        fill
        loading="lazy"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
        className="object-cover"
      />
    </div>
  );
}

/** Seasonal pairs shown at the bottom of the gallery page. */
export default function VideoShowcase() {
  return (
    <Section className="border-t border-ink/10">
      <h2 className="h-section max-w-2xl">Every season, same crew.</h2>
      <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-6">
        {GROUPS.map((g) => (
          <div key={g.label}>
            <p className="mb-3 font-display text-lg font-semibold tracking-tight text-ink">{g.label}</p>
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
