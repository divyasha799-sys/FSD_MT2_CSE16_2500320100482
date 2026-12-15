
function ProductList({ products, onDelete, onAddToCart }) {
  return (
    <div id="products" className="product-container">
      <h2>Our Products</h2>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            <h3>{product.productName}</h3>

            <p>Category: {product.category}</p>
            <p>Price: ₹{product.price}</p>
            <p>Stock: {product.stock}</p>
            <p>{product.description}</p>

            <button onClick={() => onAddToCart(product)}>
              Add to Cart
            </button>

            <button onClick={() => onDelete(product._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
