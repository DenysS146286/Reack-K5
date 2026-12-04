import { useState, useEffect } from "react";

function Dialog({ mode, product, onClose, onSave, onDelete }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  const [error, setError] = useState("");

  // Fill form when editing
  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategory(product.category);
      setPrice(product.price);
    }
  }, [product]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !category.trim() || price === "") {
      setError("All fields are required!");
      return;
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      setError("Price must be a valid non-negative number!");
      return;
    }

    onSave({
      name: name.trim(),
      category: category.trim(),
      price: Number(price)
    });
  };

  const isDelete = mode === "delete";

  return (
    <div className="overlay">
      <div className="dialog">

        <h2>
          {mode === "add" && "Add product"}
          {mode === "edit" && "Edit product"}
          {mode === "delete" && "Delete product"}
        </h2>

        {isDelete ? (
          <p>Are you sure you want to delete {product.name}?</p>
        ) : (
          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />

            <input
              type="number"
              min="0"
              step="any"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">Save</button>

          </form>
        )}

        {isDelete && (
          <button onClick={() => onDelete(product.id)}>
            Confirm delete
          </button>
        )}

        <button className="cancel" onClick={onClose}>
          Cancel
        </button>

      </div>
    </div>
  );
}

export default Dialog;