import { useState, useEffect } from "react";

import ItemList from "./components/ItemList";
import Dialog from "./components/Dialog";

const URL = "http://localhost:3001/products";

function App() {
  const [products, setProducts] = useState([]);

  const [dialog, setDialog] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [error, setError] = useState("");

  // GET products
  useEffect(() => {
    fetch(URL)
      .then((response) => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then((data) => setProducts(data))
      .catch(() => setError("Could not load products."));
  }, []);

  // Open dialog
  const openDialog = (mode, product = null) => {
    setSelectedProduct(product);
    setDialog(mode);
    setError("");
  };

  // Close dialog
  const closeDialog = () => {
    setDialog(null);
    setSelectedProduct(null);
  };

  // ADD or EDIT
  const handleSave = async (form) => {
    try {
      const isAdd = dialog === "add";

      const response = await fetch(
        isAdd ? URL : `${URL}/${selectedProduct.id}`,
        {
          method: isAdd ? "POST" : "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(
            isAdd ? form : { ...form, id: selectedProduct.id }
          )
        }
      );

      if (!response.ok) throw new Error();

      const savedProduct = await response.json();

      if (isAdd) {
        setProducts([...products, savedProduct]);
      } else {
        setProducts(
          products.map((product) =>
            product.id === savedProduct.id
              ? savedProduct
              : product
          )
        );
      }

      closeDialog();

    } catch {
      setError("Could not save product.");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error();

      setProducts(products.filter((product) => product.id !== id));

      closeDialog();

    } catch {
      setError("Could not delete product.");
    }
  };

  return (
    <div className="container">

      <header>
        <h1>Product Manager</h1>

        <button onClick={() => openDialog("add")}>
          + Add product
        </button>
      </header>

      {error && <p className="error">{error}</p>}

      <ItemList
        products={products}
        onEdit={(product) => openDialog("edit", product)}
        onDelete={(product) => openDialog("delete", product)}
      />

      {dialog && (
        <Dialog
          mode={dialog}
          product={selectedProduct}
          onClose={closeDialog}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}

    </div>
  );
}

export default App;