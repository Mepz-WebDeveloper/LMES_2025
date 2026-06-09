import {
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useLocation } from "react-router-dom";
function OrderDetails() {
  const location = useLocation();
  const { order } = location.state || {};
  if (!order) {
    return <div>Order not found</div>;
  }
  return (
    <>
      <Box>
        <CheckCircleIcon color="green" />
        <h3>Order Placed Successfully</h3>
        <p>Thank you your purchase. Your order has been confirmed.</p>
      </Box>
      <Box sx={{ p: 2 }}>
        <h4>
          <b>Order Details</b>
        </h4>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography gutterBottom variant="h6" component="div">
            Order ID
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
            Created Date
          </Typography>

          <Typography gutterBottom variant="h6" component="div">
            Total Amount
          </Typography>
        </Stack>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography gutterBottom variant="h5" component="div">
            {order.order._id}
          </Typography>
          <Typography gutterBottom variant="h6" component="div">
            {order.order.createdDate}
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {order.order.total}
          </Typography>
        </Stack>
      </Box>
      <Box>
        <h4>
          <b>Items Ordered</b>
        </h4>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product Name</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {order.order.products.map((item) => {
                return (
                  <TableRow>
                    <TableCell>{item.productName}</TableCell>
                    <TableCell>{item.price}</TableCell>
                    <TableCell>{item.quantity ? item.quantity : 1}</TableCell>
                    <TableCell>{order.order.total}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <Box sx={{ p: 2 }}>
        <h4>
          <b>Order Details</b>
        </h4>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography gutterBottom variant="h6" component="div">
            Sub Total :
          </Typography>
          <Typography gutterBottom variant="h5" component="div">
            {order.order.subTotal}
          </Typography>
        </Stack>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography gutterBottom variant="h5" component="div">
            Shipping Fee
          </Typography>
          <Typography gutterBottom variant="h6" component="div">
            {order.order.shippingFee}
          </Typography>
        </Stack>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Typography gutterBottom variant="h5" component="div">
            <b>Total</b>
          </Typography>
          <Typography gutterBottom variant="h6" component="div">
            <b>{order.order.total}</b>
          </Typography>
        </Stack>
      </Box>
    </>
  );
}

export default OrderDetails;
