import { CateringProduct, RetailProduct } from '../../types/product';
import { displayCurrency } from '../../utilities/currency';
import { ProductImage } from './ProductImage';

interface CateringProps {
  product: CateringProduct;
  type: 'catering';
}

interface RetailProps {
  product: RetailProduct;
  type: 'retail';
}

export function ProductPricingListItem({
  product,
  type,
}: CateringProps | RetailProps) {
  const { description, priceCatering, subtitle, title, weight } = product;

  return (
    <li className="mx-4 my-8 max-w-[18rem] text-center sm:mx-6">
      <ProductImage product={product} />
      <h3 className="mt-6 text-3xl font-semibold">{title}</h3>
      <p className="mt-2 text-xs uppercase">{`${weight} ${subtitle}`}</p>
      <p className="my-6">
        <span dangerouslySetInnerHTML={{ __html: description }} />
      </p>
      <dl>
        {type === 'retail' && (
          <>
            <dt className="text-xs uppercase">Suggested retail price</dt>
            <dd className="mt-1 mb-6 text-3xl leading-none font-light">
              {displayCurrency(product.priceMsrp)}
            </dd>
          </>
        )}
        <dt className="text-xs uppercase">
          {type === 'retail' ? 'Your price' : 'Price'}
        </dt>
        <dd className="mt-1 text-3xl leading-none font-light">
          {displayCurrency(
            type === 'retail' ? product.priceRetailer : priceCatering,
          )}
        </dd>
      </dl>
    </li>
  );
}
