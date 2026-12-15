
import { useState } from "react";

import Navbar from "./components/Navbar";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Orders from "./components/Orders";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // Add new product
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      _id: Date.now().toString()
    };

    setProducts([...products, newProduct]);
  };

  // Delete product
  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product._id !== id));
  };

  // Add product to cart
  const addToCart = (product) => {
    if (product.stock <= 0) {
      alert("Product is out of stock!");
      return;
    }

    const existing = cart.find(
      (item) => item._id === product._id
    );

    if (existing) {
      if (existing.quantity >= product.stock) {
        alert("Maximum available stock reached!");
        return;
      }

      setCart(
        cart.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        { ...product, quantity: 1 }
      ]);
    }
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item._id !== id));
  };

  // Place order
  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const totalAmount = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const newOrder = {
      _id: Date.now().toString(),
      customerId: "student1",
      items: [...cart],
      totalAmount: totalAmount,
      status: "Placed"
    };

    setOrders([...orders, newOrder]);
    setCart([]);

    alert("Order placed successfully!");
  };

  return (
    <>
      <Navbar />

      <main>
        {/* Add Product */}
        <ProductForm onAddProduct={addProduct} />

        {/* Display Products */}
        <ProductList
          products={products}
          onDelete={deleteProduct}
          onAddToCart={addToCart}
        />

        {/* Shopping Cart */}
        <Cart
          cart={cart}
          onRemove={removeFromCart}
          onPlaceOrder={placeOrder}
        />

        {/* Order History */}
        <Orders orders={orders} />
      </main>
    </>
  );
}

export default App;
