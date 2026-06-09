import shirtOne from "./assets/ShirtModelOne.jpg";
import StarRateIcon from "@mui/icons-material/StarRate";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import StarOutlineIcon from "@mui/icons-material/StarOutline";
function ProductDetail() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.5fr 2.5fr" }}>
      <img src={shirtOne} height="500vh" width="95%"></img>
      <div style={{ textAlign: "left" }}>
        <p>HOME/SHOP/WOMEN/SHOP</p>
        <h2 style={{ margin: "10px 0px 15px 0px" }}>Plain White Shirt</h2>
        <p>
          <StarRateIcon />
          <StarRateIcon />
          <StarRateIcon />
          <StarHalfIcon />
          <StarOutlineIcon />
          <span style={{ textAlign: "center" }}>(15)</span>
        </p>
        <h4>
          <s style={{fontWeight:"lighter"}}>$69.00</s> <span color="blue">$59.00</span>
        </h4>
        <p style={{ fontSize: "medium" }}>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Dolore ad
          accusantium quisquam velit, mollitia assumenda?
        </p>
        <select
          style={{
            display: "Block",
            padding: "10px",
            margin: "10px 0px 20px 0px",
          }}
        >
          <option>Select Size</option>
          <option>XL</option>
          <option>L</option>
          <option>M</option>
          <option>S</option>
        </select>
        <button
          style={{
            padding: "12px",
            margin: "10px 0px 20px 0px",
            backgroundColor: "blue",
          }}
        >
          ADD TO CART
        </button>
        <p style={{ fontSize: "small" }}>Category: Women, Polo, Casual</p>
        <p style={{ fontSize: "small" }}>Tags: Modern, Design, Cotton</p>
      </div>
    </div>
  );
}

export default ProductDetail;
