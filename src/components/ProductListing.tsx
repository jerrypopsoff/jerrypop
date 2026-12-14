import { Product } from '../types/product';
import { ProductImage } from './common/ProductImage';

export function ProductListing({ product }: { product: Product }) {
  const { allergens, description, ingredients, subtitle, title } = product;

  return (
    <li className="mx-4 my-8 max-w-[18rem] text-center sm:mx-6">
      <ProductImage product={product} />
      <h2 className="mt-6 text-2xl font-semibold">{title}</h2>
      <p className="mt-1 text-xs uppercase">{subtitle}</p>
      <p className="my-6">{description}</p>
      <p className="text-justify text-xs uppercase">
        <b>Ingredients:</b> {ingredients.join(', ')}
      </p>
      {allergens.length ? (
        <p className="mt-2 text-justify text-xs uppercase">
          <b>Contains:</b> {allergens.join(', ')}
        </p>
      ) : null}
    </li>
  );
}
