import ProductItem from "./ProductItem";

function ProductList({ products, onEdit, onDelete }) {
  return (
    <div className="product-list">
      {products.length === 0 ? (
        <p>No products available</p>
      ) : (
        products.map((product, index) => (
          <ProductItem
            key={index}
            product={product}
            onEdit={() => onEdit(index)}
            onDelete={() => onDelete(index)}
          />
        ))
      )}
    </div>
  );
}

export default ProductList;
