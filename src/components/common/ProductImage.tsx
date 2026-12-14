import Image from 'next/image';
import type { Product } from '../../types/product';

export function ProductImage({ product }: { product: Product }) {
  const { image, imageAlt, title } = product;

  // The WebPs are sized for these cards. Recompressing blurs the small print.
  return (
    <Image
      alt={imageAlt ?? `Bag of ${title} craft popcorn`}
      className="mx-auto h-auto w-60"
      src={image}
      unoptimized
    />
  );
}
