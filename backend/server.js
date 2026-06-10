const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://greatman9794_db_user:cymatics@movie.faccpow.mongodb.net/mern-task?retryWrites=true&w=majority&appName=movie"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

const ProductSchema = new mongoose.Schema({
  name: String,
  price: Number,
});

const Product = mongoose.model("Product", ProductSchema);

app.get("/seed", async (req, res) => {
  try {
    await Product.deleteMany({});

    await Product.insertMany([
      { name: "Laptop", price: 50000 },
      { name: "Phone", price: 25000 },
      { name: "Headphones", price: 3000 },
    ]);

    res.send("Data Added");
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});