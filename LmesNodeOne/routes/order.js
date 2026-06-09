var express = require("express");
var router = express.Router();
var Orders = require("../models/order-models");
var User = require("../models/user-models");
var jwt = require("jsonwebtoken");

const adminAuthorization = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) {
    res.status(403).send("Authorization Failed - No token provided");
  }
  jwt.verify(token, "Password", (err, user) => {
    if (err) {
      res.status(403).send("Authorization Failed - Password Mismatch");
    }
    if (user.role == "WebDeveloper") {
      next();
    } else {
      res.status(403).send("Authorization Failed - Admin Acesses Required");
    }
  });
};
router.post("/add-orders", adminAuthorization, async (req, res) => {
  const token = req.headers.authorization;
  try {
    if (!token) {
      return res.status(403).send("Authorization Failed - No Token Provided");
    }
    jwt.verify(token, "Password", async (err, decoded) => {
      if (err) {
        return res.status(403).send("Authorization Failed - Invalid Token");
      }
      const userName = decoded.userName;
      const user = await User.findOne({ email: userName });
      if (!user) {
        return res.status(403).send("User Not Found");
      }
      req.body.userName = user.userName;
      req.body.address = user.address;
      req.body.phoneNumber = user.phone;
      await Orders.create({ ...req.body });
      const order = await Orders.findOne({ phoneNumber: user.phone });
      if (!order) {
        return res.status(403).send("Order Not Found");
      }
      return res.status(200).json({
        message: "Order Created Successfully",
        user: user,
        order: order,
      });
    });
  } catch (error) {
    return res.status(500).send(error);
  }
});

router.get("/getAllOrders", adminAuthorization, async (req, res) => {
  const token = req.headers.authorization;
  try {
    if (!token) {
      return res.status(403).send("Authorization Failed - No Token Provided");
    }
    jwt.verify(token, "Password", async (err, decoded) => {
      if (err) {
        return res.status(403).send("Authorization Failed - Invalid Token");
      }
      const userName = decoded.userName;
      const user = await User.findOne({ email: userName });
      if (!user) {
        return res.status(403).send("User Not Found");
      }
      const orders = await Orders.find({ userName: user.userName });
      return res.json(orders);
    });
  } catch (error) {
    return res.status(500).send(error);
  }
});

router.get(
  "/getOrderByUser/:username",
  adminAuthorization,
  async (req, res) => {
    const { username } = req.params;
    const orders = await Orders.find({ userName: username });
    return res.json(orders);
  },
);

router.delete("/cancelOrder/:id", adminAuthorization, async (req, res) => {
  const { id } = req.params;
  try {
    const deleteOrder = await Orders.findByIdAndDelete(id);
    if (!deleteOrder) {
      return res.status(404).send("Order Not Found");
    }
    return res.send("Order Deleted Successfully");
  } catch (error) {
    return res.status(500).send("Error Cancelling Order");
  }
});

module.exports = router;
