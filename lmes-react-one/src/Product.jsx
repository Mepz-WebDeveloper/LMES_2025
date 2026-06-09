import phoneOne from "./assets/Phone_1.avif";
function Product({ products }) {
  return (
    <>
      {products.map((product, index) => {
        return (
          <div
            key={index}
            style={{ display: "flex", gap: "30px", marginBottom: "10px" }}
          >
            <img src={product.img} height="200px" width="200px" alt="" />
            <div style={{ textAlign: "left" }}>
              <h1>{product.name}</h1>
              <h3>{product.describtion}</h3>
              <h3>{product.price}</h3>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default Product;
