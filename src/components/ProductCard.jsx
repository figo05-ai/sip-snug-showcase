import { Link } from 'react-router-dom';
import { useDemo } from '../store/DemoStore';
import { egp, short } from '../lib/format';

export default function ProductCard({ product, onOpen }) {
  const { favorites, toggleFavorite, addToCart, notify, categoryById, session } = useDemo();
  const isFavorite = favorites.includes(product.id);
  const soldOut = product.stock <= 0;
  const low = product.stock > 0 && product.stock <= 10;
  const category = categoryById(product.categoryId);
  const price = Number(product.price) - Number(product.discountPrice || 0);

  const quickAdd = (event) => {
    event.stopPropagation();
    const result = addToCart({ productId: product.id, qty: 1, variant: product.variants?.[0] || '' });
    if (result.ok) notify(`${product.name} added to cart.`);
    else notify(result.message, 'error');
  };

  const favorite = (event) => {
    event.stopPropagation();
    if (!session) {
      notify('Log in to save favourites in this demo.', 'error');
      return;
    }
    toggleFavorite(product.id);
  };

  return (
    <article className={`mcard ${soldOut ? 'is-sold-out' : ''}`}>
      <button type="button" className="mcard-hit" onClick={() => onOpen(product)} aria-label={`View ${product.name}`} />
      <div className="mimg">
        <img src={product.image} alt={product.name} loading="lazy" width="640" height="480" />
        {product.featured && <div className="mbdg hot"><i className="fas fa-star" /> Hot</div>}
        {soldOut && <div className="mbdg sold"><i className="fas fa-ban" /> Sold out</div>}
        {low && !soldOut && <div className="mbdg low"><i className="fas fa-box" /> Only {product.stock} left</div>}
        <button
          type="button"
          className={`mhrt ${isFavorite ? 'active' : ''}`}
          aria-label={isFavorite ? `Remove ${product.name} from favourites` : `Save ${product.name} to favourites`}
          aria-pressed={isFavorite}
          onClick={favorite}
        >
          <i className={`${isFavorite ? 'fas' : 'far'} fa-heart`} />
        </button>
      </div>
      <div className="mbody">
        <div className="mcat">{category?.name || 'Cafe'}</div>
        <div className="mtit">{product.name}</div>
        <div className="mdesc">{short(product.description)}</div>
        <div className="mfoot">
          <div>
            <div className="mprice">
              {egp(price)}
              {product.discountPrice ? <small>{egp(product.price)}</small> : null}
            </div>
            <div className="mstars">
              <i className="fas fa-star" />
              <span>{Number(product.rating).toFixed(1)} · {product.reviewCount} demo reviews</span>
            </div>
          </div>
          <button
            type="button"
            className="madd"
            title={soldOut ? 'Sold out' : 'Add to cart'}
            aria-label={soldOut ? `${product.name} is sold out` : `Add ${product.name} to cart`}
            disabled={soldOut}
            onClick={quickAdd}
          >
            <i className={`fas ${soldOut ? 'fa-ban' : 'fa-plus'}`} />
          </button>
        </div>
      </div>
    </article>
  );
}
