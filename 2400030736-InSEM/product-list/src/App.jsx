 import React, { useState } from 'react';
const products = [
  { name: 'Pen', price: 10, category: 'Stationery' },
  { name: 'Notebook', price: 30, category: 'Stationery' },
  { name: 'Backpack', price: 200, category: 'Bags' },
  { name: 'Laptop', price: 50000, category: 'Electronics' },
  { name: 'Charger', price: 1000, category: 'Electronics' },
];
const categories = ['All', 'Stationery', 'Bags', 'Electronics'];
function ProductList() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(prod => prod.category === selectedCategory);

  return (
    <div>
      <h2>Product List</h2>
      <div>
        <label>Filter by Category: </label>
        <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <ul>
        {filteredProducts.map((prod, idx) => (
          <li key={idx}>
            {prod.name} — ₹{prod.price} ({prod.category})
          </li>
        ))}
      </ul>
    </div>
  );
}
export default ProductList;