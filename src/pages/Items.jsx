
import React, { useState } from "react";

function Items() {
  const [items, setItems] = useState([]);
  const [itemName, setItemName] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState("");

  const addItem = () => {
    if (itemName.trim() === "") {
      setError("Error: Item name is required!");
      return;
    }

    if (editIndex !== null) {
      const updatedItems = [...items];
      updatedItems[editIndex] = itemName;
      setItems(updatedItems);
      setEditIndex(null);
    } else {
      setItems([...items, itemName]);
    }

    setItemName("");
    setError("");
  };

  const editItem = (index) => {
    setItemName(items[index]);
    setEditIndex(index);
    setError("");
  };

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
    setError("");
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Items Management</h2>

      <input
        type="text"
        placeholder="Enter item name"
        value={itemName}
        onChange={(e) => {
          setItemName(e.target.value);
          setError("");
        }}
        className="border p-2 rounded mr-2"
      />

      <button
        onClick={addItem}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {editIndex !== null ? "Update Item" : "Add Item"}
      </button>

      {error && (
        <p className="text-red-600 mt-3">{error}</p>
      )}

      <h3 className="font-bold mt-6 mb-3">Item List</h3>

      {items.length === 0 ? (
        <p>No items available.</p>
      ) : (
        items.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 mb-3"
          >
            <span>{item}</span>

            <button
              onClick={() => editItem(index)}
              className="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => deleteItem(index)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Items;
