const moongoose = require("mongoose");
const schema = moongoose.Schema;
const orderSchema = new schema({
  //add fields userName, productName, quantity, price, address, phoneNumber
  userName: { type: String, required: true },
  products: [
    {
      productName: { type: String, required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      Image: { type: String, required: true },
    },
  ],
  shippingFee: { type: Number, required: true },
  subTotal: { type: Number, required: true },
  total: { type: Number, required: true },
  address: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  createdDate: { type: Date, default: Date.now },
});

const Orders = moongoose.model("orders", orderSchema);
module.exports = Orders;
