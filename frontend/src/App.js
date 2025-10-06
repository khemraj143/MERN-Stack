import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(() => {
    // Initialize cart from localStorage
    try {
      const savedCart = localStorage.getItem("cart");
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error("Failed to parse cart from localStorage", error);
      return [];
    }
  });

  //Fetch Products from Backend
  useEffect(() => {
    fetch("http://localhost:3300/api/products")
      .then(res => res.json())
      .then(setProducts)
      .catch(err => console.error("Fetch error:", err));
  }, []);

  //Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  //Add to Cart
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  
  //Update item quantity in cart
  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      setCart(cart.filter(item => item.id !== id));
    } else {
      setCart(cart.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  
  const handleCheckout = async () => {
    try {
      const res = await fetch("http://localhost:3300/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart.map(({ id, quantity }) => ({ id, quantity })) }),
      });
      const data = await res.json();
      alert(data.message);
      setCart([]); // clear cart
    } catch (err) {
      console.error(err);
      alert("Checkout failed!");
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛍️ Product Store</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "10px", width: "200px" }}>
            <img src={product.imageUrl} alt={product.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
            <h4>{product.name}</h4>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <hr />

      <h3>🛒 Cart ({cart.length} items)</h3>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span>{item.name} (₹{item.price})</span>
                <div>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span style={{ margin: '0 10px' }}>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <span>₹{item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <h4>Total: ₹{total}</h4>
          <button onClick={handleCheckout}>Checkout</button>
        </>
      )}
    </div>
  );
}

export default App;