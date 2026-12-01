import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import CartIcon from '../cart/CartIcon.jsx';
import logo from '../../assets/logoFull.png'
import { FiShoppingCart } from 'react-icons/fi';

function Header() {
  const { itemCount } = useCart();

  return (
   <>
   {/* Top moving teaser */}
   <div className="top-teaser">
        <div className="top-teaser__track">
          <span>🚚 Бесплатна достава за повеќе од 4 производи!</span>
          <span>🚚 Бесплатна достава за повеќе од 4 производи!</span>
          <span>🚚 Бесплатна достава за повеќе од 4 производи!</span>
          <span>🚚 Бесплатна достава за повеќе од 4 производи!</span>
        </div>
      </div>

    <header className="layout-header">
      <Link to="/api" className="layout-header__logo">
       <img className='header__logo'
          src={logo}
          alt="Honey background"
        />
      </Link>
      <nav className="layout-header__nav">
        <Link to="/api">Почетна</Link>
        <Link to="/api/products">Производи</Link>
          <Link to={"/api/about"}>За нас</Link>
          <Link to={"/api/contact"}>Контакт</Link>
      </nav>
        <Link to="/api/cart" className="layout-header__cart-link layout-header__cart-link--right">
          <FiShoppingCart />
          <CartIcon count={itemCount} />
        </Link>

    </header>
    </>
  );
}

export default Header;
