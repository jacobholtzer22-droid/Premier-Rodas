import Image from 'next/image';

/** A real, optimized job photo with a small corner radius and no shadow. */
export default function Photo({
  src,
  alt,
  className = '',
  aspect = 'aspect-[4/3]',
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  position = 'object-center',
}: {
  src: string;
  alt: string;
  className?: string;
  aspect?: string;
  priority?: boolean;
  sizes?: string;
  position?: string;
}) {
  return (
    <div className={`${aspect} relative w-full overflow-hidden rounded bg-brand-100 ${className}`}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`object-cover ${position}`} />
    </div>
  );
}
