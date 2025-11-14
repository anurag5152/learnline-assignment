import { useState } from 'react';
import ProductList from './components/ProductList';
import ShoppingCart from './components/ShoppingCart';

export default function App() {
  const initialProducts = [
    { id: 1, name: 'Laptop', category: 'Electronics', price: 1200, image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400' },
    { id: 2, name: 'T-Shirt', category: 'Clothing', price: 25, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400' },
    { id: 3, name: 'The Great Gatsby', category: 'Books', price: 15, image: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400' },
    { id: 4, name: 'Smartphone', category: 'Electronics', price: 800,   image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400' },
    { id: 5, name: 'Jeans', category: 'Clothing', price: 50, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400' },
    { id: 6, name: 'Sapiens', category: 'Books', price: 20, image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400' },
  ];

  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleAddToCart = (product) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div style={{ display: 'flex', gap: '20px', padding: '20px' }}>
      <div style={{ flex: 2 }}>
        <ProductList
          products={initialProducts}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          onAddToCart={handleAddToCart}
        />
      </div>

      <div style={{ flex: 1 }}>
        <ShoppingCart
          cart={cart}
          onRemoveFromCart={handleRemoveFromCart}
        />
      </div>
    </div>
  );
}