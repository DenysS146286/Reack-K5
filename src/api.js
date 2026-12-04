const URL = "http://localhost:3001/products";

// GET - get all products
export const getProducts = async () => {
  const response = await fetch(URL);
  return response.json();
};

// POST - add product
export const addProduct = async (product) => {
  const response = await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  });

  return response.json();
};

// PUT - edit product
export const updateProduct = async (id, product) => {
  const response = await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  });

  return response.json();
};

// DELETE - delete product
export const deleteProduct = async (id) => {
  await fetch(`${URL}/${id}`, {
    method: "DELETE"
  });
};