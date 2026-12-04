import { VIDEO_GROUPS } from '@/lib/videos';

/**
 * All job clips pulled from the Rodas Premier Facebook page, grouped by work type.
 * Lazy: preload="none" with a poster, so nothing downloads until someone hits play.
 */
export default function VideoGallery() {
  return (
    <div className="space-y-14">
      {VIDEO_GROUPS.map((g) => (
        <div key={g.label}>
          <h3 className="font-display text-xl font-semibold text-ink">{g.label}</h3>
          <div className="mt-5 grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {g.videos.map((v, i) => {
              const landscape = v.w > v.h;
              return (
                <div
                  key={v.src}
                  className={`overflow-hidden rounded-2xl bg-brand-950 shadow-soft ring-1 ring-brand-900/10 ${
                    landscape ? 'col-span-2' : ''
                  }`}
                  style={{ aspectRatio: `${v.w} / ${v.h}` }}
                >
                  <video
                    className="h-full w-full object-cover"
                    src={v.src}
                    poster={v.poster}
                    controls
                    muted
                    playsInline
                    preload="none"
                    aria-label={`${g.label}, clip ${i + 1}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
