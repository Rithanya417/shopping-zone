import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Profile({ ordersCount, wishlistCount }) {
  const [name, setName] = useState("Arun Kumar");
  const [email, setEmail] = useState("arun.shoppingzone@gmail.com");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [address, setAddress] = useState("12, Anna Nagar, Chennai, Tamil Nadu - 600040");
  const [editing, setEditing] = useState(false);

  return (
    <div style={{ display: 'flex', gap: '25px', padding: '30px 60px', backgroundColor: '#f1f3f6', minHeight: '100vh' }}>
      {/* Left Sidebar (Flipkart Style) */}
      <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div style={styles.box}>
          <p style={{ margin: 0, fontSize: '12px', color: '#666' }}>Hello,</p>
          <h3 style={{ margin: '4px 0 0' }}>{name}</h3>
        </div>

        <div style={styles.box}>
          <Link to="/orders" style={styles.sideLink}>📦 MY ORDERS ({ordersCount})</Link>
          <hr style={{ border: '0.5px solid #eee' }} />
          <Link to="/wishlist" style={styles.sideLink}>❤️ MY WISHLIST ({wishlistCount})</Link>
          <hr style={{ border: '0.5px solid #eee' }} />
          <p style={{ ...styles.sideLink, color: '#2874f0' }}>👤 PROFILE INFORMATION</p>
        </div>
      </div>

      {/* Right Main Profile Details */}
      <div style={{ flex: 1, ...styles.box }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3>Personal Information</h3>
          <button onClick={() => setEditing(!editing)} style={styles.editBtn}>
            {editing ? "Save Details" : "Edit"}
          </button>
        </div>

        <div style={styles.fieldGroup}>
          <label style={styles.label}>Full Name</label>
          <input disabled={!editing} value={name} onChange={(e) => setName(e.target.value)} style={styles.input} />
        </div>

        <div style={styles.fieldGroup}>
          <label style={styles.label}>Email Address</label>
          <input disabled={!editing} value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} />
        </div>

        <div style={styles.fieldGroup}>
          <label style={styles.label}>Mobile Number</label>
          <input disabled={!editing} value={phone} onChange={(e) => setPhone(e.target.value)} style={styles.input} />
        </div>

        <div style={styles.fieldGroup}>
          <label style={styles.label}>Saved Delivery Address</label>
          <textarea disabled={!editing} value={address} onChange={(e) => setAddress(e.target.value)} style={{ ...styles.input, height: '70px' }} />
        </div>
      </div>
    </div>
  );
}

const styles = {
  box: { backgroundColor: '#fff', padding: '20px', borderRadius: '6px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
  sideLink: { display: 'block', textDecoration: 'none', color: '#333', fontWeight: 'bold', padding: '8px 0', fontSize: '14px' },
  editBtn: { backgroundColor: '#2874f0', color: '#fff', border: 'none', padding: '6px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' },
  fieldGroup: { marginTop: '18px' },
  label: { display: 'block', fontSize: '13px', color: '#666', marginBottom: '6px' },
  input: { width: '100%', maxWidth: '450px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px' }
};

export default Profile;
