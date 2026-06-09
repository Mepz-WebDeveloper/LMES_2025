let express = require("express");
let router = express.Router();
router.get("/productList", (request, response) => {
  response.send("This product list page");
});

router.post("/sum", (request, response) => {
  let { a, b } = request.query;
  let sum = parseInt(a) + parseInt(b);
  response.send("The sum of two number is " + sum);
});

router.post("/subtract", (request, response) => {
  let { a, b } = request.query;
  let sub = a - b;
  response.send("The subracted value of a - b is " + sub);
});

router.post("/multiply", (request, response) => {
  let { a, b } = request.query;
  let mul = a * b;
  response.send("The Multiplied value of a * b is " + mul);
});

router.post("/divide", (request, response) => {
  let { a, b } = request.query;
  let div = a / b;
  response.send("The divided value of a / b is" + div);
});

module.exports = router;
