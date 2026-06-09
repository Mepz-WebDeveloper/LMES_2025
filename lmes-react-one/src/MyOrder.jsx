import {
  Box,
  Card,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";

function MyOrders() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const getOrder = async () => {
      try {
        const response = await fetch(
          "http://localhost:3000/orders/getAllOrders",
          {
            method: "GET",
            headers: {
              authorization: localStorage.getItem("token"),
              "Content-Type": "application/json",
            },
            signal: controller.signal,
          },
        );

        const fetchData = await response.json();
        setData(fetchData);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    };

    getOrder();

    return () => controller.abort();
  }, []);

  return (
    <>
      {data.length > 0 ? (
        data.map((order) => (
          <Box key={order._id} sx={{ mb: 3 }}>
            {/* Order table */}
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Order ID</TableCell>
                    <TableCell>Created Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Total Amount</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>{order._id}</TableCell>
                    <TableCell>{order.createdDate}</TableCell>
                    <TableCell>Success</TableCell>
                    <TableCell>{order.total}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>

            {/* Products table */}
            {(order.products && order.products.length) > 0 && (
              <TableContainer
                sx={{
                  mt: 2,
                  width: "50%",
                  margin: "0 auto",
                  bgcolor: "grey.100",
                }}
              >
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Product Name</TableCell>
                      <TableCell>Quantity</TableCell>
                      <TableCell>Price</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {order.products.map((item) => (
                      <TableRow key={item._id ?? item.productName}>
                        <TableCell>{item.productName}</TableCell>
                        <TableCell>{item.quantity}</TableCell>
                        <TableCell>{item.price}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Box>
        ))
      ) : (
        <Typography>No Data Found</Typography>
      )}
    </>
  );
}

export default MyOrders;
