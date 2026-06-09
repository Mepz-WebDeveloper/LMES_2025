import { Card, CardMedia, Link } from "@mui/material";
import pant from "./assets/Pant.jpg";
import shirt from "./assets/Shirt.jpg";
import tshirt from "./assets/Tshirt.jpg";
import { Link as RouterLink } from "react-router-dom";
let categories = [
  { image: pant, path: "/Pant" },
  { image: shirt, path: "/Shirt" },
  { image: tshirt, path: "/Tshirt" },
];
function Garnments() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "10px",
      }}
    >
      {categories.map((item) => {
        return (
          <Link component={RouterLink} to={item.path}>
            <Card sx={{ maxWidth: 345 }}>
              <CardMedia
                sx={{ height: 240 }}
                image={item.image}
                title="green iguana"
              />
            </Card>
          </Link>
        );
      })}
    </div>
  );
}

export default Garnments;
