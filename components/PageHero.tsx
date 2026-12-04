import Image from 'next/image';
import { ReactNode } from 'react';

/**
 * Photo band with the page title, used at the top of every inner page.
 * The fixed, transparent header sits over the top of it.
 */
export default function PageHero({
  title,
  description,
  image = '/images/gallery/rodas-404.jpg',
  position = 'object-[50%_70%]',
  children,
}: {
  title: string;
  description?: string;
  image?: string;
  position?: string;
  eyebrow?: string; // accepted for compatibility, intentionally not rendered
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className={`-z-20 object-cover ${position}`}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/65" />
      <div className="container-page flex min-h-[380px] flex-col justify-end pb-12 pt-32 sm:min-h-[460px] sm:pb-16">
        <h1 className="font-display text-[2.5rem] font-bold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl">
          {title}
        </h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-[1.7] text-white/90">{description}</p>}
        {children}
      </div>
    </section>
  );
}
