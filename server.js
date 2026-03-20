const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/orders", (req, res) => {
  res.json([
    { id: 1, product: "Laptop", amount: 50000 },
    { id: 2, product: "Phone", amount: 20000 }
  ]);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});