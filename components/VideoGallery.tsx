import { VIDEO_GROUPS } from '@/lib/videos';
import VideoTile from '@/components/VideoTile';

/**
 * All job clips pulled from the Rodas Premier Facebook page, grouped by work type.
 * Lazy: preload="none" with a poster, so nothing downloads until someone hits play.
 */
export default function VideoGallery() {
  return (
    <div className="space-y-14">
      {VIDEO_GROUPS.map((g) => (
        <div key={g.label}>
          <h3 className="h-sub border-b border-ink/10 pb-3">{g.label}</h3>
          <div className="mt-6 grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {g.videos.map((v, i) => {
              const landscape = v.w > v.h;
              return (
                <VideoTile
                  key={v.src}
                  src={v.src}
                  poster={v.poster}
                  label={`${g.label}, clip ${i + 1}`}
                  className={landscape ? 'col-span-2' : ''}
                  style={{ aspectRatio: `${v.w} / ${v.h}` }}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
