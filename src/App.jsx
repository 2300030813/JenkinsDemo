import { useState } from "react";
import "./App.css";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";

function App() {
  const [products, setProducts] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const addOrUpdateProduct = (product) => {
    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = product;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts([...products, product]);
    }
  };

  const editProduct = (index) => {
    setEditIndex(index);
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <h1>Product CRUD App</h1>
      <ProductForm
        addOrUpdateProduct={addOrUpdateProduct}
        editProduct={editIndex !== null ? products[editIndex] : null}
      />
      <ProductList
        products={products}
        onEdit={editProduct}
        onDelete={deleteProduct}
      />
    </div>
  );
}

export default App;
