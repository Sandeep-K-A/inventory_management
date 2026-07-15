require("dotenv").config();
const express = require("express");

const inventoryRoutes = require("./routes/inventoryRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 500;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Inventory management API is running",
    endpoints: {
      getAll: "GET /api/inventory",
      getOne: "GET /api/inventory/:id",
      create: "POST /api/inventory",
      update: "PUT /api/inventory/:id",
      delete: "DELETE /api/inventory/:id",
      filterExample: "GET /api/inventory?category=Electronics&minQuantity=10",
      searchExample: "GET /api/inventory?search=mouse",
    },
  });
});

app.use("/api/inventory", inventoryRoutes);
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Inventory backend running on http://localhost:${PORT}`);
});

module.exports = app;
