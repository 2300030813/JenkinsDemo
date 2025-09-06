import { useState, useEffect } from "react";

function ProductForm({ addOrUpdateProduct, editProduct }) {
  const [form, setForm] = useState({ name: "", price: "" });

  useEffect(() => {
    if (editProduct) {
      setForm(editProduct);
    }
  }, [editProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    addOrUpdateProduct(form);
    setForm({ name: "", price: "" });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Product Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        type="number"
        name="price"
        placeholder="Product Price"
        value={form.price}
        onChange={handleChange}
      />
      <button type="submit">
        {editProduct ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
}

export default ProductForm;
