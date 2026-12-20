import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import CartIcon from '../cart/CartIcon.jsx';
import logo from '../../assets/logo-final.png'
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
        <NavLink to="/api" end>Почетна</NavLink>
        <NavLink to="/api/products">Производи</NavLink>
        <NavLink to="/api/about">За нас</NavLink>
        <NavLink to="/api/contact">Контакт</NavLink>
      </nav>
        <Link to="/api/cart" className="layout-header__cart-link layout-header__cart-link--right" data-cart-target>
          <FiShoppingCart />
          <CartIcon count={itemCount} />
        </Link>

    </header>
    </>
  );
}

export default Header;
