import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import ProductImage from './ProductImage.jsx';
import { flyToCart } from '../../utils/flyToCart.js';
import { useJustAdded } from '../../hooks/useJustAdded.js';
import honeyimg from '../../assets/honey-jar.jpeg';

function ProductCard({ product }) {
  const { id, name, price, imageUrl } = product;
  const { addItem } = useCart();
  const [justAdded, markAdded] = useJustAdded();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem({ productId: id, name, price, imageUrl });
    markAdded();
    flyToCart(e.currentTarget);
  };

  return (
    <article className="product-card">
      <Link to={`/api/products/${id}`}>
        <ProductImage src={honeyimg} alt={name} />
        <h3 className="product-card__title">{name}</h3>
        <p className="product-card__price">{Number(price)} ден.</p>
      </Link>
      <button
        type="button"
        className={`product-card__add${justAdded ? ' is-added' : ''}`}
        onClick={handleAddToCart}
      >
        {justAdded ? 'Додадено ✓' : 'Додади во кошничка'}
      </button>
    </article>
  );
}

export default ProductCard;
