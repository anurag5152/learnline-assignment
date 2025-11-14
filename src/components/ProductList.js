export default function ProductList({ products, selectedCategory, onCategoryChange, onAddToCart }) {
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  const categories = ['All', 'Electronics', 'Books', 'Clothing'];

  return (
    <div>
      <h2>Products</h2>
      
      <div style={{ marginBottom: '20px' }}>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            style={{
              padding: '10px 20px',
              margin: '5px',
              backgroundColor: selectedCategory === category ? '#007bff' : '#e0e0e0',
              color: selectedCategory === category ? 'white' : 'black',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
        {filteredProducts.map(product => (
          <div key={product.id} style={{
            border: '1px solid #ddd',
            padding: '15px',
            borderRadius: '8px',
            backgroundColor: 'white'
          }}>
            <img 
              src={product.image} 
              alt={product.name}
              style={{
                width: '100%',
                height: '200px',
                objectFit: 'cover',
                borderRadius: '8px',
                marginBottom: '10px'
              }}
            />
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p style={{ fontSize: '20px', fontWeight: 'bold', color: 'green' }}>
              ${product.price}
            </p>
            <button
              onClick={() => onAddToCart(product)}
              style={{
                width: '100%',
                padding: '10px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p>No products found in this category.</p>
      )}
    </div>
  );
}