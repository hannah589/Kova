const express = require("express");

const app = express();

app.get("/api", (req, res) => {
  res.json({ message: "KOVA server is working" });
});

app.get("/api/products", (req, res) => {
  res.json({ message: "Products route is working" });
});

module.exports = app;
