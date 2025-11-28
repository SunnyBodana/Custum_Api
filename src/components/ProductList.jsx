// src/components/ProductList.jsx
import { useState } from 'react';

function ProductList({ 
  products, 
  categories, 
  selectedCategory, 
  loading, 
  onAddToCart, 
  onCategoryChange,
  onReload 
}) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner">⏳</div>
        <p>Products load ho rahe hain...</p>
      </div>
    );
  }

  return (
    <div className="product-list">
      <div className="section-header">
        <h2>
          {selectedCategory === 'all' ? 'All Products' : selectedCategory} 
          ({filteredProducts.length})
        </h2>
        
        <div className="controls">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <select 
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="category-select"
          >
            <option value="all">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <button onClick={onReload} className="reload-btn">
            🔄 Refresh
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p> No products found!</p>
          <button onClick={onReload} className="reload-btn">
            Try Again
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <img 
                src={product.image} 
                alt={product.title}
                className="product-image"
                loading="lazy"
              />
              <div className="product-info">
                <h3 className="product-title">
                  {product.title.length > 50 
                    ? `${product.title.substring(0, 50)}...`
                    : product.title
                  }
                </h3>
                <p className="product-category"> {product.category}</p>
                <div className="product-price"> ${product.price}</div>
                <div className="product-rating">
                   {product.rating?.rate} ({product.rating?.count} reviews)
                </div>
              </div>
              <button 
                onClick={() => onAddToCart(product)}
                className="add-to-cart-btn"
              >
                 Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;