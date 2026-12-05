import VideoTile from '@/components/VideoTile';

const CLIPS = [
  { f: 'job-05', label: 'Boulder and rock bed install along a deck' },
  { f: 'job-02', label: 'Grading under a deck with a compact loader' },
  { f: 'job-06', label: 'Finished river rock around a pool' },
  { f: 'job-04', label: 'Hauling material along a pool deck' },
  { f: 'job-03', label: 'Loading out brush at a commercial property' },
  { f: 'job-01', label: 'Laying new sod' },
  { f: 'fb-21', label: 'Lawn maintenance clip 1' },
  { f: 'fb-24', label: 'Lawn maintenance clip 2' },
  { f: 'fb-30', label: 'Fall cleanup clip' },
  { f: 'fb-32', label: 'Snow removal clip' },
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
        <div key={c.f} role="listitem" className="w-[62vw] max-w-[280px] flex-none snap-start sm:w-[260px]">
          <VideoTile
            src={`/videos/${c.f}.mp4`}
            poster={`/videos/${c.f}.jpg`}
            label={c.label}
            className="aspect-[9/16]"
          />
        </div>
      ))}
    </div>
  );
}
