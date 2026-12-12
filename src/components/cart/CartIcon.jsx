function CartIcon({ count = 0 }) {
  if (count <= 0) return null;
  // key={count} remounts the badge on every change so the pop animation replays.
  return <span key={count} className="cart-icon" aria-label={`${count} items in cart`}>{count}</span>;
}

export default CartIcon;
