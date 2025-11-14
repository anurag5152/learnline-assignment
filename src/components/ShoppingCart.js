export default function ShoppingCart({ cart, onRemoveFromCart }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '20px',
      borderRadius: '8px',
      position: 'sticky',
      top: '20px'
    }}>
      <h2>Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div>
            {cart.map(item => (
              <div key={item.id} style={{
                backgroundColor: 'white',
                padding: '10px',
                marginBottom: '10px',
                borderRadius: '5px',
                border: '1px solid #ddd'
              }}>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
                <p style={{ fontWeight: 'bold', color: 'green' }}>
                  ${item.price} × {item.quantity} = ${item.price * item.quantity}
                </p>
                <button
                  onClick={() => onRemoveFromCart(item.id)}
                  style={{
                    padding: '5px 15px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer'
                  }}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div style={{
            borderTop: '2px solid #ddd',
            paddingTop: '15px',
            marginTop: '15px'
          }}>
            <h3>Total: ${total.toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
}