import { useState } from "react";
import "./App.css";

function App() {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "T-Shirt",
      category: "Clothes",
      quantity: 3,
      packed: false,
      favorite: true,
    },
    {
      id: 2,
      name: "Passport",
      category: "Documents",
      quantity: 1,
      packed: false,
      favorite: false,
    },
  ]);

  const [newItem, setNewItem] = useState("");
  const [category, setCategory] = useState("Clothes");
  const [quantity, setQuantity] = useState(1);
  const [search, setSearch] = useState("");

  const addItem = () => {
    if (!newItem.trim()) return;

    const item = {
      id: Date.now(),
      name: newItem,
      category,
      quantity,
      packed: false,
      favorite: false,
    };

    setItems([...items, item]);
    setNewItem("");
    setQuantity(1);
  };

  const togglePacked = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, packed: !item.packed }
          : item
      )
    );
  };

  const toggleFavorite = (id) => {
    setItems(
      items.map((item) =>
        item.id === id
          ? { ...item, favorite: !item.favorite }
          : item
      )
    );
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const packedItems = items.filter(
    (item) => item.packed
  ).length;

  const progress =
    items.length > 0
      ? Math.round((packedItems / items.length) * 100)
      : 0;

  const categories = [...new Set(items.map((i) => i.category))];

  return (
    <div className="container">
      <h1>✈ Smart Packing Checklist</h1>

      {/* Progress */}
      <div className="progress-section">
        <h3>
          Packed {packedItems} of {items.length} items
        </h3>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p>{progress}% Complete</p>
      </div>

      {/* Add Item */}
      <div className="form">
        <input
          type="text"
          placeholder="Item name"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Clothes</option>
          <option>Electronics</option>
          <option>Documents</option>
          <option>Toiletries</option>
          <option>Medicines</option>
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />

        <button onClick={addItem}>Add Item</button>
      </div>

      {/* Search */}
      <input
        className="search"
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Categories */}
      {categories.map((cat) => (
        <div key={cat} className="category">
          <h2>{cat}</h2>

          {filteredItems
            .filter((item) => item.category === cat)
            .map((item) => (
              <div className="item" key={item.id}>
                <div>
                  <input
                    type="checkbox"
                    checked={item.packed}
                    onChange={() =>
                      togglePacked(item.id)
                    }
                  />

                  <span
                    className={
                      item.packed ? "packed" : ""
                    }
                  >
                    {item.name} ({item.quantity})
                  </span>

                  {item.favorite && " ⭐"}
                </div>

                <div>
                  <button
                    onClick={() =>
                      toggleFavorite(item.id)
                    }
                  >
                    ♥
                  </button>

                  <button
                    onClick={() =>
                      deleteItem(item.id)
                    }
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
        </div>
      ))}

      {/* Favorites */}
      <div className="favorites">
        <h2>⭐ Favorite Items</h2>

        <ul>
          {items
            .filter((item) => item.favorite)
            .map((item) => (
              <li key={item.id}>{item.name}</li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default App;