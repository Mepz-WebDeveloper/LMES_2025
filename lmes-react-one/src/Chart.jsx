import {
  Box,
  Button,
  Divider,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Chart() {
  let productList = useSelector((state) => state.chart.productList);
  const [showReceipt, setshowReceipt] = useState(false);

  const subTotal = useMemo(
    () =>
      productList.reduce((sum, product) => sum + Number(product.price || 0), 0),
    [productList],
  );
  const shippingFee = (subTotal * 10) / 100;
  const total = subTotal + shippingFee;
  const [formData, setFormData] = useState({
    products: productList.map((item) => ({
      productName: item.productName,
      quantity: Number(item.quantity),
      price: Number(item.price),
      Image: item.Image,
    })),
    shippingFee: Number(shippingFee),
    subTotal: Number(subTotal),
    total: Number(total),
  });
  const navigate = useNavigate();
  const handleOnPay = async () => {
    alert("IN");
    console.log(formData);
    try {
      let response = await fetch("http://localhost:3000/orders/add-orders", {
        method: "POST",
        body: JSON.stringify(formData),
        headers: {
          authorization: localStorage.getItem("token"),
          "Content-type": "application/json",
        },
      });
      if (response.ok) {
        let data = await response.json();
        console.log("Success:", data);
        alert("Payment Successful");
        navigate("/OrderConfirmation", { state: { order: data } });
      } else {
        let error = await response.json();
        console.error("Error", error);
        alert("Paymrnt Failed. Please try again");
      }
    } catch (err) {
      console.error("Network Error:", err);
      alert("Something went wrong. Please try again later");
    }
  };
  return (
    <>
      <Box sx={{ marginLeft: "24px" }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {productList.map((item) => {
                return (
                  <TableRow>
                    <TableCell>{item.title}</TableCell>
                    <TableCell>{item.price}</TableCell>
                    <TableCell>{item.quantity ? item.quantity : 1}</TableCell>
                    <TableCell>
                      {item.price * (item.quantity ? item.quantity : 1)}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            width: "30%",
            textAlign: "left",
          }}
        >
          <Typography variant="h4">CAR TOTALS</Typography>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="p">Sub Total</Typography>
            <Typography variant="p">{subTotal}</Typography>
          </Box>
          <Divider />
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="p">Shipping Fee</Typography>
            <Typography variant="p">{shippingFee}</Typography>
          </Box>
          <Divider />
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Typography variant="p">Total</Typography>
            <Typography variant="p">{total}</Typography>
          </Box>
          <Button onClick={() => setshowReceipt(true)}>Click to pay</Button>
        </Box>
      </Box>
      {showReceipt && (
        <Paper
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            border: "1px solid #000",
            boxShadow: "0px 2px 4px 4px rgba(0,0,0,0.5)",
            p: 4,
            zIndex: 2000,
          }}
        >
          {productList.map((item) => {
            return (
              <TableRow>
                <TableCell>{item.title}</TableCell>
                <TableCell>{item.price}</TableCell>
                <TableCell>{item.quantity ? item.quantity : 1}</TableCell>
                <TableCell>
                  {item.price * (item.quantity ? item.quantity : 1)}
                </TableCell>
              </TableRow>
            );
          })}
          <>
            <Box sx={{ textAlign: "left", marginLeft: "15px" }}>
              <label>Sub Total: {subTotal}</label>
            </Box>
            <Box sx={{ textAlign: "left", marginLeft: "15px" }}>
              <label>Shipping Fee: {shippingFee}</label>
            </Box>
            <Box sx={{ textAlign: "left", marginLeft: "15px" }}>
              <label>Total: {total}</label>
            </Box>
            <Button
              onClick={() => {
                setshowReceipt(false);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleOnPay}>Pay Now</Button>
          </>
        </Paper>
      )}
    </>
  );
}

export default Chart;
