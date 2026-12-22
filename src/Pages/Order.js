import React from 'react';

function Orders({ orders }) {
  return (
    <div style={{ padding: '30px 60px', backgroundColor: '#f1f3f6', minHeight: '100vh' }}>
      <h2>My Orders</h2>
      {orders.map((order) => (
        <div key={order.id} style={styles.orderCard}>
          <img src={order.image} alt={order.title} style={styles.img} />
          <div style={{ flex: 2 }}>
            <span style={{ fontSize: '12px', color: '#878787' }}>Order ID: {order.id}</span>
            <h4 style={{ margin: '4px 0' }}>{order.title}</h4>
            <p style={{ margin: 0, color: '#555', fontSize: '13px' }}>Ordered on: {order.date}</p>
          </div>
          <div style={{ flex: 1, fontWeight: 'bold', fontSize: '16px' }}>₹{order.price}</div>
          <div style={{ flex: 1 }}>
            <span style={{ color: '#26a541', fontWeight: 'bold' }}>● {order.status}</span>
            <p style={{ fontSize: '12px', color: '#666', margin: '4px 0 0' }}>Your item has been processed</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  orderCard: { display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: '#fff', padding: '20px', borderRadius: '6px', marginBottom: '15px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  img: { width: '90px', height: '70px', objectFit: 'cover', borderRadius: '4px' }
};

export default Orders;
