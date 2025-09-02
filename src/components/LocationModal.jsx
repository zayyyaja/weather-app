import React, { useState } from "react";

export default function LocationModal({ onClose, onSearch }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSearch(input);
    setInput("");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Change Location</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter city..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
