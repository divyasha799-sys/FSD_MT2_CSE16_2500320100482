
function Cart({ cart, onRemove, onPlaceOrder }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-container" id="cart">
      <h2>Shopping Cart</h2>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      {cart.map((item) => (
        <div className="cart-item" key={item._id}>
          <h3>{item.productName}</h3>

          <p>Price: ₹{item.price}</p>
          <p>Quantity: {item.quantity}</p>

          <button onClick={() => onRemove(item._id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: ₹{total}</h3>

      <button
        onClick={onPlaceOrder}
        disabled={cart.length === 0}
      >
        Place Order
      </button>
    </div>
  );
}

export default Cart;
