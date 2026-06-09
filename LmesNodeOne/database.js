const { MongoClient } = require("mongodb");
fun
const url = "mongodb://localhost:27017/";
const client = new MongoClient(url);
client.connect();
const dbName = "Ecommerce";
const db = client.db(dbName);
const collection = db.collection("Products");
collection.insertOne({
  name: "Ipad",
  category: "Tablet",
  price: 25000,
  image_path: "Sample_Url",
});


