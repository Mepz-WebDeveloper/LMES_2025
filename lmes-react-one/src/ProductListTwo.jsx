import ProductCard from "./ProductCard";
import imgOne from "./assets/Phone_2.avif";
import imgTwo from "./assets/Phone_1.avif";
import imgThree from "./assets/Phone_3.avif";
import imgFour from "./assets/Phone_4.avif";
import { useDispatch } from "react-redux";
function ProductListTwo() {
  let Prducts = [
    {
      id: 1,
      Image: imgOne,
      productName: "One Plus",
      price: 10000,
      quantity: "",
    },
    {
      id: 2,
      Image: imgTwo,
      productName: "Samsung",
      price: 20000,
      quantity: "",
    },
    {
      id: 3,
      Image: imgThree,
      productName: "Motorola",
      price: 30000,
      quantity: "",
    },
    { id: 4, Image: imgFour, productName: "OPPO", price: 40000, quantity: "" },
    {
      id: 5,
      Image: imgFour,
      productName: "RealMe",
      price: 50000,
      quantity: "",
    },
    {
      id: 6,
      Image: imgThree,
      productName: "Lanevo",
      price: 60000,
      quantity: "",
    },
    { id: 7, Image: imgOne, productName: "MI", price: 70000, quantity: "" },
    { id: 8, Image: imgTwo, productName: "Nokia", price: 80000, quantity: "" },
  ];
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: "10px",
      }}
    >
      {Prducts.map((item) => {
        return <ProductCard Product={item} />;
      })}
      {/*<ProductCard Product={ProductOne} />
      <ProductCard Product={ProductTwo} />
       <ProductCard />
      <ProductCard />
      <ProductCard />
      <ProductCard />
      <ProductCard />
      <ProductCard /> */}
    </div>
  );
}

export default ProductListTwo;
