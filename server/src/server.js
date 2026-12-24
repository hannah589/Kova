const express = require("express");
const config = require("./config/config");
const helmet = require("helmet");
const cors = require("cors");

const app = express();

const testRoute = require("./routes/test");
const authRoutes = require("./routes/auth");
//const productsRoutes = require("./routes/products");

// Middleware
const corsOptions = require("./middleware/corsOptions")
const { terminalLogger, fileLogger } = require("./middleware/morgan")
const apiErrorHandler = require("./middleware/apiErrorHandler");
const ApiError = require("./utils/ApiError");

app.use(helmet());
app.use(cors(corsOptions))
app.use(terminalLogger);
app.use(fileLogger);

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

app.get("/api", (req, res) => {
  res.json({ message: "KOVA server working" });
});

/*
app.get("/api/products", (req, res) => {
  res.json({ message: "Products endpoint working" });
});
*/

// Routes
app.use("/api", testRoute);
app.use("/api/auth", authRoutes);
//app.use("/api/products", productsRoutes);

// Error handling
app.use((req, res, next) => {
  next(ApiError.notFound());
});
app.use(apiErrorHandler);

// Export Express app for Vercel
module.exports = app;

// Start server locally
if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
  });
}
