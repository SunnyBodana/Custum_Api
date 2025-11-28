// src/App.jsx
import { useState, useEffect } from 'react';
import shopAPI from './api/shopApi';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import UserProfile from './components/UserProfile';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // 🔹 Load products using Custom API
  const loadProducts = async (category = 'all') => {
    setLoading(true);
    setError('');
    try {
      console.log('🚀 Loading products...');
      let productsData;
      
      if (category === 'all') {
        productsData = await shopAPI.products.getAll();
      } else {
        productsData = await shopAPI.products.getByCategory(category);
      }
      
      setProducts(productsData);
      setSelectedCategory(category);
      console.log('✅ Products loaded successfully!');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Load categories using Custom API
  const loadCategories = async () => {
    try {
      const categoriesData = await shopAPI.products.getCategories();
      setCategories(categoriesData);
    } catch (err) {
      console.error('Failed to load categories:', err.message);
    }
  };

  // 🔹 Add to cart using Custom API
  const addToCart = async (product) => {
    try {
      const result = await shopAPI.cart.addItem(product);
      if (result.success) {
        setCart(prev => {
          const existingItem = prev.find(item => item.id === result.cartItem.id);
          if (existingItem) {
            return prev.map(item =>
              item.id === result.cartItem.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
          }
          return [...prev, result.cartItem];
        });
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔹 Remove from cart using Custom API
  const removeFromCart = async (itemId) => {
    try {
      const result = await shopAPI.cart.removeItem(itemId);
      if (result.success) {
        setCart(prev => prev.filter(item => item.id !== itemId));
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔹 Update quantity using Custom API
  const updateQuantity = async (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }

    try {
      const result = await shopAPI.cart.updateQuantity(itemId, newQuantity);
      if (result.success) {
        setCart(prev =>
          prev.map(item =>
            item.id === itemId ? { ...item, quantity: newQuantity } : item
          )
        );
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔹 User login using Custom API
  const handleLogin = async () => {
    try {
      const result = await shopAPI.users.login('johnd', 'm38rmF$');
      if (result.success) {
        setUser(result.user);
        localStorage.setItem('token', result.token);
        setError('');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔹 User logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  // 🔹 Place order using Custom API
  const placeOrder = async () => {
    if (cart.length === 0) {
      setError('Cart is empty!');
      return;
    }

    try {
      const orderData = {
        userId: user?.id || 1,
        date: new Date().toISOString(),
        products: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity
        }))
      };

      const result = await shopAPI.orders.create(orderData);
      if (result.success) {
        setCart([]);
        setError('');
        alert(`🎉 ${result.message}\nOrder ID: ${result.orderId}`);
      }
    } catch (err) {
      setError(err.message);
    }
  };

  // Load products and categories when app starts
  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1> MyShop </h1>
        <p>Modern React e-commerce with organized API calls</p>
        {user && (
          <div className="user-welcome">
            Welcome, {user.name}! 
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        )}
      </header>

      {/* Navigation Tabs */}
      <nav className="tabs">
        <button 
          className={activeTab === 'products' ? 'active' : ''}
          onClick={() => setActiveTab('products')}
        >
           Products
        </button>
        <button 
          className={activeTab === 'cart' ? 'active' : ''}
          onClick={() => setActiveTab('cart')}
        >
           Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
        </button>
        <button 
          className={activeTab === 'profile' ? 'active' : ''}
          onClick={() => setActiveTab('profile')}
        >
           {user ? 'Profile' : 'Login'}
        </button>
      </nav>

      {/* Error Display */}
      {error && (
        <div className="error">
          ⚠️ {error}
          <button onClick={() => setError('')} className="close-error">✕</button>
        </div>
      )}

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'products' && (
          <ProductList 
            products={products}
            categories={categories}
            selectedCategory={selectedCategory}
            loading={loading}
            onAddToCart={addToCart}
            onCategoryChange={loadProducts}
            onReload={() => loadProducts('all')}
          />
        )}

        {activeTab === 'cart' && (
          <Cart 
            cartItems={cart}
            onRemoveItem={removeFromCart}
            onUpdateQuantity={updateQuantity}
            onPlaceOrder={placeOrder}
            user={user}
          />
        )}

        {activeTab === 'profile' && (
          <UserProfile 
            user={user}
            onLogin={handleLogin}
            onLogout={handleLogout}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React Vite + Custom API Architecture</p>
      </footer>
    </div>
  );
}

export default App;