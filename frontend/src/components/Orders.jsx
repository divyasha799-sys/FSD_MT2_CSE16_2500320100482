
function Orders({ orders }) {
  return (
    <div id="orders" className="orders-container">
      <h2>Order History</h2>

      {orders.length === 0 && <p>No orders yet.</p>}

      {orders.map((order, index) => (
        <div className="order-card" key={order._id || index}>
          <h3>Order #{index + 1}</h3>

          <p>Customer: {order.customerId}</p>
          <p>Total: ₹{order.totalAmount}</p>
          <p>Status: {order.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;
