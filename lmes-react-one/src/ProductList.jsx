import { useState } from "react";

function ProductList({ products }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  function handlePriceAlert(productName, price) {
    alert(`${productName}:${price}`);
    setSelectedProduct(productName);
  }
  return (
    <div
      style={{ maxWidth: "600px", margin: "20px", border: "1px solid #999" }}
    >
      {products.length === 0 ? (
        <p>No Products Found</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {products.map((product, index) => {
            let isOnSale = product.onSale;
            const highlightStyle = {
              backgroundColor: isOnSale ? "#ffeb3b" : "#f5f5f5",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "8px",
              border: isOnSale ? "2px solid #ff9800" : "1px solid #ddd",
              boxShadow: isOnSale ? "0 4px 8px rgba(255,152,0,0.3)" : "none",
            };
            return (
              <li key={index} style={highlightStyle}>
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <h3
                      style={{
                        margin: "0 0 5px 0",
                        color: isOnSale ? "#d32f2f" : "#333",
                      }}
                    >
                      {product.name}
                      {isOnSale && "ON SALE"}
                    </h3>
                    <p style={{ margin: 0, color: "#666" }}>
                      {product.describtion}
                    </p>
                  </div>
                  <button
                    style={{
                      backgroundColor: "#4caf50",
                      color: "white",
                      border: "none",
                      padding: "10px 20px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                    onClick={() =>
                      handlePriceAlert(product.name, product.price)
                    }
                  >
                    Show Price
                  </button>
                </div>
                {selectedProduct === product.name && (
                  <p
                    style={{
                      marginTop: "10px",
                      color: "#4caf50",
                      fontWeight: "bold",
                    }}
                  >
                    The product price is <b>{product.price}</b>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default ProductList;
