'use client';

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

/**
 * Poster image with a simple custom play button. No native controls until the
 * clip is playing. Nothing downloads until someone taps play (preload none).
 */
export default function VideoTile({
  src,
  poster,
  label,
  className = '',
  style,
}: {
  src: string;
  poster?: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const start = () => {
    setPlaying(true);
    const v = ref.current;
    if (v) {
      v.muted = false;
      v.play().catch(() => {
        v.muted = true;
        v.play().catch(() => {});
      });
    }
  };

  return (
    <div className={`relative overflow-hidden rounded bg-ink ${className}`} style={style}>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src={src}
        poster={poster}
        playsInline
        preload="none"
        controls={playing}
        aria-label={label}
        data-video-tile
        onEnded={() => setPlaying(false)}
      />
      {!playing && (
        <button
          type="button"
          onClick={start}
          aria-label={`Play video: ${label}`}
          className="absolute inset-0 grid place-items-center bg-ink/10 transition-colors hover:bg-ink/25"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-ink">
            <Play className="ml-0.5 h-6 w-6 fill-current" />
          </span>
        </button>
      )}
    </div>
  );
}
