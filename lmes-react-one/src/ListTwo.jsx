import { useState } from "react";

function ProductListTwo({ products }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const onButtonClick = (productName, productPrice) => {
    alert(`${productName} : ${productPrice}`);
  };
  return (
    <div
      style={{ maxWidth: "600px", margin: "20px", border: "1px solid #999" }}
    >
      {products.length === 0 ? (
        <p>No Files is there to display</p>
      ) : (
        <ul style={{ listStyle: "none", padding: "0" }}>
          {products.map((product, index) => {
            let isOnSale = product.onSale;
            return (
              <li
                key={index}
                style={{
                  border: isOnSale ? "2px Solid green" : "1px solid #999",
                  backgroundColor: isOnSale ? "yellow" : "#fff",
                  color: isOnSale ? "red" : "#333",
                  marginBottom: "15px",
                  borderRadius: "8px",
                  margin: "10px 0",
                  padding: "15px",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <h3 style={{ margin: "0", padding: "0" }}>
                      {product.name}
                    </h3>
                    <p>{product.describtion}</p>
                  </div>
                  <button
                    style={{
                      padding: "10px 20px",
                      borderRadius: "5px",
                    }}
                    onClick={() => onButtonClick(product.name, product.price)}
                  >
                    Show Price
                  </button>
                </div>
                {selectedProduct === product.name && (
                  <p>Product Price is {product.price}</p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
export default ProductListTwo;
