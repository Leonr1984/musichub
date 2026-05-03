import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";
import "./Cart.css";

function Cart() {
  const { isLoggedIn } = useContext(AuthContext);
  const {
    cart,
    cartCount,
    updateCartItem,
    removeFromCart,
    clearCart,
    getCartTotal,
    loading,
  } = useContext(CartContext);

  if (!isLoggedIn) {
    return (
      <div className="cart-page">
        <div className="not-logged-in">
          <h1>Please Login</h1>
          <p>You need to be logged in to view your cart</p>
          <Link to="/login" className="login-link-btn">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="cart-page">
        <div className="loading">Loading cart...</div>
      </div>
    );
  }

  const handleQuantityChange = async (productId, newQuantity) => {
    if (newQuantity < 1) return;

    try {
      await updateCartItem(productId, newQuantity);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update cart");
    }
  };

  const handleRemove = async (productId, productName) => {
    if (!window.confirm(`Remove ${productName} from cart?`)) {
      return;
    }

    try {
      await removeFromCart(productId);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to remove item");
    }
  };

  const handleClearCart = async () => {
    if (!window.confirm("Are you sure you want to clear your cart?")) {
      return;
    }

    try {
      await clearCart();
    } catch (error) {
      alert("Failed to clear cart");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>Shopping Cart</h1>
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Start adding some amazing instruments!</p>
          <Link to="/products" className="browse-btn">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <p>
          {cartCount} {cartCount === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="cart-content">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.product._id} className="cart-item">
              <Link to={`/products/${item.product._id}`} className="item-image">
                <img src={item.product.image} alt={item.product.name} />
              </Link>

              <div className="item-details">
                <Link
                  to={`/products/${item.product._id}`}
                  className="item-name"
                >
                  {item.product.name}
                </Link>
                <p className="item-brand">{item.product.brand}</p>
                <p className="item-category">{item.product.category}</p>
                {!item.product.inStock && (
                  <p className="out-of-stock-warning">⚠️ Out of Stock</p>
                )}
              </div>

              <div className="item-quantity">
                <button
                  onClick={() =>
                    handleQuantityChange(item.product._id, item.quantity - 1)
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() =>
                    handleQuantityChange(item.product._id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>

              <div className="item-price">
                <p className="unit-price">${item.product.price}</p>
                <p className="total-price">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>

              <button
                className="remove-btn"
                onClick={() =>
                  handleRemove(item.product._id, item.product.name)
                }
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal ({cartCount} items)</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-divider"></div>

          <div className="summary-row total">
            <span>Total</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>

          <button className="checkout-btn">Proceed to Checkout</button>

          <button className="clear-cart-btn" onClick={handleClearCart}>
            Clear Cart
          </button>

          <Link to="/products" className="continue-shopping">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
