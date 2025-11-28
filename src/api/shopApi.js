// src/api/shopApi.js
import axios from 'axios';

// Create axios instance with common settings
const apiClient = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
});

// Interceptors for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status}`);
    return response;
  },
  (error) => {
    console.error('Response Error:', error.message);
    return Promise.reject(error);
  }
);

// Centralized API calls
const shopAPI = {
  
  // PRODUCTS RELATED FUNCTIONS
  products: {
    // Get all products
    getAll: async () => {
      try {
        console.log('Fetching all products...');
        const response = await apiClient.get('/products');
        return response.data;
      } catch (error) {
        console.error('Failed to fetch products:', error.message);
        throw new Error('Unable to load products');
      }
    },

    // Get single product by ID
    getById: async (id) => {
      try {
        console.log(`Fetching product ${id}...`);
        const response = await apiClient.get(`/products/${id}`);
        return response.data;
      } catch (error) {
        console.error('Failed to fetch product:', error.message);
        throw new Error('Product details not available');
      }
    },

    // Get products by category
    getByCategory: async (category) => {
      try {
        console.log(`Fetching ${category} products...`);
        const response = await apiClient.get(`/products/category/${category}`);
        return response.data;
      } catch (error) {
        console.error('Failed to fetch category products:', error.message);
        throw new Error(`${category} products not available`);
      }
    },

    // Get all categories
    getCategories: async () => {
      try {
        console.log('Fetching categories...');
        const response = await apiClient.get('/products/categories');
        return response.data;
      } catch (error) {
        console.error('Failed to fetch categories:', error.message);
        throw new Error('Categories not available');
      }
    }
  },

  // CART RELATED FUNCTIONS
  cart: {
    // Add item to cart (simulated)
    addItem: async (product) => {
      try {
        console.log(`Adding ${product.title} to cart...`);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        return { 
          success: true, 
          message: `${product.title} added to cart successfully`,
          cartItem: { ...product, quantity: 1, id: Date.now() }
        };
      } catch (error) {
        console.error('Failed to add to cart:', error.message);
        throw new Error('Unable to add item to cart');
      }
    },

    // Remove item from cart
    removeItem: async (itemId) => {
      try {
        console.log(`Removing item ${itemId} from cart...`);
        await new Promise(resolve => setTimeout(resolve, 300));
        return { 
          success: true, 
          message: 'Item removed from cart' 
        };
      } catch (error) {
        console.error('Failed to remove from cart:', error.message);
        throw new Error('Unable to remove item from cart');
      }
    },

    // Update item quantity
    updateQuantity: async (itemId, newQuantity) => {
      try {
        console.log(`Updating quantity for item ${itemId}...`);
        await new Promise(resolve => setTimeout(resolve, 300));
        return { 
          success: true, 
          message: 'Quantity updated successfully' 
        };
      } catch (error) {
        console.error('Failed to update quantity:', error.message);
        throw new Error('Unable to update quantity');
      }
    }
  },

  // USER RELATED FUNCTIONS
  users: {
    // User login
    login: async (username, password) => {
      try {
        console.log(`Logging in user: ${username}...`);
        const response = await apiClient.post('/auth/login', {
          username,
          password
        });
        return {
          success: true,
          token: response.data.token,
          user: { 
            username, 
            name: 'John Doe',
            email: 'john@example.com',
            id: 1
          }
        };
      } catch (error) {
        console.error('Login failed:', error.message);
        throw new Error('Login failed. Please check your credentials.');
      }
    },

    // Get user profile
    getProfile: async (userId) => {
      try {
        console.log(`Fetching user ${userId} profile...`);
        const response = await apiClient.get(`/users/${userId}`);
        return response.data;
      } catch (error) {
        console.error('Failed to fetch profile:', error.message);
        throw new Error('User profile not available');
      }
    },

    // User registration (simulated)
    register: async (userData) => {
      try {
        console.log('Registering new user...');
        await new Promise(resolve => setTimeout(resolve, 1000));
        return {
          success: true,
          message: 'Registration successful',
          user: { ...userData, id: Date.now() }
        };
      } catch (error) {
        console.error('Registration failed:', error.message);
        throw new Error('Registration failed');
      }
    }
  },

  // ORDERS RELATED FUNCTIONS
  orders: {
    // Place new order
    create: async (orderData) => {
      try {
        console.log('Placing new order...');
        // Using carts endpoint for demo
        const response = await apiClient.post('/carts', orderData);
        return {
          success: true,
          orderId: response.data.id,
          message: 'Order placed successfully',
          order: response.data
        };
      } catch (error) {
        console.error('Failed to place order:', error.message);
        throw new Error('Unable to place order');
      }
    },

    // Get user's orders
    getUserOrders: async (userId) => {
      try {
        console.log(`Fetching orders for user ${userId}...`);
        const response = await apiClient.get('/carts/user/1');
        return response.data;
      } catch (error) {
        console.error('Failed to fetch orders:', error.message);
        throw new Error('Orders not available');
      }
    }
  }
};

export default shopAPI;