
import { useState } from "react";

function ProductForm({ onAddProduct }) {
  const [product, setProduct] = useState({
    productName: "",
    category: "",
    price: "",
    stock: "",
    description: ""
  });

  const handleChange = (e) => {
    setProduct({
      ...product,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(product.price) <= 200) {
      alert("Price must be greater than 200");
      return;
    }

    onAddProduct({
      ...product,
      price: Number(product.price),
      stock: Number(product.stock)
    });

    setProduct({
      productName: "",
      category: "",
      price: "",
      stock: "",
      description: ""
    });
  };

  return (
    <div className="form-container">
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit}>
        <input name="productName" placeholder="Product Name"
          value={product.productName} onChange={handleChange} required />

        <input name="category" placeholder="Category"
          value={product.category} onChange={handleChange} required />

        <input name="price" type="number" min="200.01"
          placeholder="Price" value={product.price}
          onChange={handleChange} required />

        <input name="stock" type="number" min="0"
          placeholder="Stock" value={product.stock}
          onChange={handleChange} required />

        <textarea name="description" placeholder="Description"
          value={product.description} onChange={handleChange} />

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default ProductForm;
