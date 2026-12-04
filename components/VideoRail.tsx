import VideoTile from '@/components/VideoTile';

const CLIPS = [
  { n: '01', label: 'Tear-outs, rock beds and walls, clip 1' },
  { n: '03', label: 'Tear-outs, rock beds and walls, clip 3' },
  { n: '05', label: 'Tear-outs, rock beds and walls, clip 5' },
  { n: '07', label: 'Tear-outs, rock beds and walls, clip 7' },
  { n: '10', label: 'Tear-outs, rock beds and walls, clip 10' },
  { n: '12', label: 'Tear-outs, rock beds and walls, clip 12' },
  { n: '21', label: 'Lawn care clip 1' },
  { n: '24', label: 'Lawn care clip 4' },
  { n: '30', label: 'Fall cleanup clip' },
  { n: '32', label: 'Snow removal clip' },
];

/** Horizontally scrollable row of vertical clips. */
export default function VideoRail() {
  return (
    <div
      className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 [scrollbar-width:thin]"
      role="list"
      aria-label="Job videos"
    >
      {CLIPS.map((c) => (
        <div key={c.n} role="listitem" className="w-[62vw] max-w-[280px] flex-none snap-start sm:w-[260px]">
          <VideoTile
            src={`/videos/fb-${c.n}.mp4`}
            poster={`/videos/fb-${c.n}.jpg`}
            label={c.label}
            className="aspect-[9/16]"
          />
        </div>
      ))}
    </div>
  );
}
