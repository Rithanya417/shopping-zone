import React from 'react';

function Wishlist({ wishlist, toggleWishlist, addToCart }) {
  return (
    <div style={{ padding: '30px 60px', backgroundColor: '#f1f3f6', minHeight: '100vh' }}>
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '6px' }}>
        <h2 style={{ borderBottom: '1px solid #eee', paddingBottom: '15px' }}>
          My Wishlist ({wishlist.length})
        </h2>

        {wishlist.length === 0 ? (
          <p style={{ padding: '40px 0', textAlign: 'center', color: '#666' }}>
            Your wishlist is empty! Click the ❤️ icon on any visiting card to save it here.
          </p>
        ) : (
          wishlist.map((item) => (
            <div key={item.id} style={styles.row}>
              <img src={item.image} alt={item.title} style={styles.img} />
              <div style={{ flex: 1 }}>
                <h4 style={{ margin: '0 0 6px' }}>{item.title}</h4>
                <span style={{ backgroundColor: '#388e3c', color: '#fff', padding: '2px 6px', borderRadius: '3px', fontSize: '12px' }}>
                  {item.rating} ★
                </span>
                <p style={{ fontWeight: 'bold', fontSize: '18px', margin: '8px 0' }}>
                  ₹{item.price} <span style={{ color: '#388e3c', fontSize: '13px' }}>{item.discount}</span>
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button onClick={() => addToCart(item)} style={styles.moveBtn}>Move to Cart</button>
                <button onClick={() => toggleWishlist(item)} style={styles.delBtn}>🗑️ Remove</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  row: { display: 'flex', alignItems: 'center', gap: '20px', padding: '20px 0', borderBottom: '1px solid #eee' },
  img: { width: '100px', height: '75px', objectFit: 'cover', borderRadius: '4px' },
  moveBtn: { backgroundColor: '#2874f0', color: '#fff', border: 'none', padding: '8px 14px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  delBtn: { backgroundColor: 'transparent', border: '1px solid #ddd', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer', color: '#666' }
};

export default Wishlist;
