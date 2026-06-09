import pantOne from "./assets/Pant_one.webp";
import pantTwo from "./assets/Pant_two.avif";
import pantThree from "./assets/Pant_three.webp";
import pantFour from "./assets/Pant_four.jpg";
import pantFive from "./assets/Pant_five.jpg";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { Category } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { addtoChart, chartIncrease } from "./Redux/chartReducer";
let Pants = [
  { id: 1, image: pantOne, title: "Chinnos", price: 600 },
  { id: 2, image: pantTwo, title: "Jeans", price: 700 },
  { id: 3, image: pantThree, title: "Formals", price: 500 },
  { id: 4, image: pantFour, title: "Casual Jeans", price: 800 },
  { id: 5, image: pantFive, title: "Cargo", price: 600 },
];
function Pant() {
  const dispatch = useDispatch();
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "10px",
      }}
    >
      {Pants.map((item) => {
        return (
          <Card sx={{ maxWidth: 345 }}>
            <CardMedia
              sx={{ height: 240 }}
              image={item.image}
              title="green iguana"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {item.category}
              </Typography>
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", textAlign: "left" }}
              >
                {item.price}
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                onClick={() => {
                  dispatch(chartIncrease());
                  dispatch(addtoChart(item));
                }}
              >
                Add to chart
              </Button>
            </CardActions>
          </Card>
        );
      })}
    </div>
  );
}
export default Pant;
