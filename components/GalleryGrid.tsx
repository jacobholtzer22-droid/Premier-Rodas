'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { GalleryGroup } from '@/lib/galleryGroups';

const FIRST = 8;

function GroupSection({ group, eager }: { group: GalleryGroup; eager: boolean }) {
  const [open, setOpen] = useState(false);
  const shown = open ? group.images : group.images.slice(0, FIRST);
  const more = group.images.length - FIRST;

  return (
    <section id={group.slug} className="scroll-mt-28 border-t border-ink/15 pt-10 first:border-t-0 first:pt-0">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.025em] text-ink sm:text-4xl">
            {group.title}
          </h2>
          <p className="mt-2 text-base text-ink/70">{group.blurb}</p>
        </div>
        <p className="text-sm text-ink/60">{group.images.length} photos</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {shown.map((src, i) => (
          <div key={src} className="group relative aspect-square overflow-hidden rounded bg-brand-100">
            <Image
              src={src}
              alt={`${group.title} photo ${i + 1} by Rodas Premier`}
              fill
              loading={eager && i < 4 ? 'eager' : 'lazy'}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
        ))}
      </div>

      {more > 0 && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="btn-outline mt-6"
        >
          {open ? 'Show fewer' : `Show all ${group.images.length} ${group.title.toLowerCase()} photos`}
        </button>
      )}
    </section>
  );
}

export default function GalleryGrid({ groups }: { groups: GalleryGroup[] }) {
  return (
    <div>
      <nav aria-label="Photo categories" className="flex flex-wrap gap-2">
        {groups.map((g) => (
          <a
            key={g.slug}
            href={`#${g.slug}`}
            className="inline-flex min-h-[44px] items-center rounded border border-ink/20 bg-white px-4 text-[15px] font-semibold text-ink hover:border-brand-700 hover:text-brand-700"
          >
            {g.title}
          </a>
        ))}
        <a
          href="#videos"
          className="inline-flex min-h-[44px] items-center rounded border border-ink/20 bg-white px-4 text-[15px] font-semibold text-ink hover:border-brand-700 hover:text-brand-700"
        >
          Videos
        </a>
      </nav>
      <div className="mt-10 space-y-14">
        {groups.map((g, i) => (
          <GroupSection key={g.slug} group={g} eager={i === 0} />
        ))}
      </div>
    </div>
  );
}
