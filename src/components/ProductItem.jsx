function ProductItem({ product, onEdit, onDelete }) {
  return (
    <div className="product-item">
      <div>
        <h3>{product.name}</h3>
        <p>₹{product.price}</p>
      </div>
      <div className="buttons">
        <button onClick={onEdit}>Edit</button>
        <button className="delete" onClick={onDelete}>Delete</button>
      </div>
    </div>
  );
}

export default ProductItem;
