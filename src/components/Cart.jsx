// src/components/Cart.jsx
import { useState } from 'react';

function Cart({ cartItems, onRemoveItem, onUpdateQuantity, onPlaceOrder, user }) {
  const totalAmount = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);

  if (cartItems.length === 0) {
    return (
      <div className="empty-cart">
        <h2>🛒 Your Cart</h2>
        <div className="empty-state">
          <p>Your cart is empty! </p>
          <p>Kuch products add karein shopping continue karne ke liye.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2> Your Cart</h2>
      <p className="cart-summary-text">
        Total Items: {cartItems.reduce((total, item) => total + item.quantity, 0)} | 
        Total Amount: ${totalAmount.toFixed(2)}
      </p>
      
      <div className="cart-items">
        {cartItems.map(item => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-image" />
            <div className="cart-item-details">
              <h4>{item.title}</h4>
              <p>Price: ${item.price}</p>
              <div className="quantity-controls">
                <button 
                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  className="quantity-btn"
                >
                  -
                </button>
                <span className="quantity">{item.quantity}</span>
                <button 
                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  className="quantity-btn"
                >
                  +
                </button>
              </div>
            </div>
            <button 
              onClick={() => onRemoveItem(item.id)}
              className="remove-btn"
            >
               Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div className="summary-details">
          <p>Items: {cartItems.reduce((total, item) => total + item.quantity, 0)}</p>
          <p>Total: ${totalAmount.toFixed(2)}</p>
          <p>Shipping: $0.00</p>
          <p className="final-total">Final Total: ${totalAmount.toFixed(2)}</p>
        </div>
        
        {!user ? (
          <div className="login-required">
            <p> Please login to place order</p>
          </div>
        ) : (
          <button onClick={onPlaceOrder} className="order-btn">
            Place Order (${totalAmount.toFixed(2)})
          </button>
        )}
      </div>
    </div>
  );
}

export default Cart;