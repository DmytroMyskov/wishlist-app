import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {
  const [item, setItem] = useState('');
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const storedList = localStorage.getItem('wishlist');
    if (storedList) setWishlist(JSON.parse(storedList));
  }, []);

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addItem = (e) => {
    e.preventDefault();
    if (!item.trim()) return;
    setWishlist([...wishlist, { id: Date.now(), name: item.trim(), bought: false }]);
    setItem('');
  };

  const removeItem = (id) => {
    setWishlist(wishlist.filter(i => i.id !== id));
  };

  const toggleBought = (id) => {
    setWishlist(
      wishlist.map(i => i.id === id ? { ...i, bought: !i.bought } : i)
    );
  };

  return (
    <div className="wishlist-container">
      <h1>My Wishlist</h1>
      <form onSubmit={addItem} className="wishlist-form">
        <input
          type="text"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="Add new item..."
        />
        <button type="submit">Add</button>
      </form>

      <ul className="wishlist-list">
        {wishlist.map(i => (
          <li key={i.id} className={i.bought ? 'bought' : ''}>
            <span onClick={() => toggleBought(i.id)}>{i.name}</span>
            <button onClick={() => removeItem(i.id)}>Remove</button>
          </li>
        ))}
      </ul>

      {wishlist.length === 0 && <p>😻 Add something cool 😻</p>}
    </div>
  );
}
