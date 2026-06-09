import Card from "@mui/material/Card";
import {
  CardActionArea,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { useContext } from "react";
import { LoginContext } from "./Context/LoginContext";
import { MailContext } from "./Context/MailContext";
import { increase } from "./Redux/reducer";
import { useDispatch } from "react-redux";
import { addtoChart, chartIncrease } from "./Redux/chartReducer";

function ProductCard({ Product }) {
  const { count, setCount } = useContext(MailContext);
  const dispatch = useDispatch();
  return (
    <>
      <Card sx={{ maxWidth: 295 }}>
        <CardActionArea>
          <CardMedia
            component="img"
            height="190"
            image={Product.Image}
            alt="green iguana"
          />
          <CardContent sx={{ textAlign: "left" }}>
            <Typography gutterBottom variant="h5" component="div">
              {Product.productName}
            </Typography>
            <Typography variant="body2" sx={{ color: "text.secondary" }}>
              {Product.price}
            </Typography>
            <Button
              variant="contained"
              size="small"
              onClick={() => {
                dispatch(addtoChart(Product));
                dispatch(chartIncrease());
              }}
            >
              Add to chart
            </Button>
          </CardContent>
        </CardActionArea>
      </Card>
    </>
  );
}

export default ProductCard;
