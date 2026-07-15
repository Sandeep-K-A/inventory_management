const { AppError } = require("../middleware/errorHandler");
const { inventory, getNextId } = require("../model/inventoryData");

// GET /api/inventory
// GET /api/inventory?category=Electronics
// GET /api/inventory?minQuantity=10&maxQuantity=100
// GET /api/inventory?search=mouse
const getAllItems = (req, res) => {
  const { category, minQuantity, maxQuantity, search } = req.query;

  let results = [...inventory];

  if (category) {
    results = results.filter(
      (item) => item.category.toLowerCase() === String(category).toLowerCase(),
    );
  }
  console.log(results);

  if (minQuantity !== undefined) {
    const min = Number(minQuantity);
    if (!Number.isNaN(min)) {
      results = results.filter((item) => item.quantity >= min);
    }
  }

  if (maxQuantity !== undefined) {
    const max = Number(maxQuantity);
    if (!Number.isNaN(max)) {
      results = results.filter((item) => item.quantity <= max);
    }
  }

  if (search) {
    const searchTerm = String(search).toLowerCase();
    results = results.filter((item) =>
      item.name.toLowerCase().includes(searchTerm),
    );
  }

  res.status(200).json({
    success: true,
    count: results.length,
    data: results,
  });
};

// GET /api/inventory/:id
const getItemById = (req, res, next) => {
  const id = Number(req.params.id);

  const item = inventory.find((i) => i.id === id);

  if (!item) {
    return next(new AppError(`Item with id ${id} not found`, 404));
  }

  res.status(200).json({ success: true, data: item });
};

// POST /api/inventory
const createItem = (req, res) => {
  const { name, category, quantity, price } = req.body;

  const newItem = {
    id: getNextId(),
    name: name.trim(),
    category: category.trim(),
    quantity,
    price,
  };

  inventory.push(newItem);

  res.status(201).json({
    success: true,
    message: "Item created",
    data: newItem,
  });
};

// PUT /api/inventory/:id
const updateItem = (req, res, next) => {
  const id = Number(req.params.id);
  const index = inventory.findIndex((i) => i.id === id);

  if (index === -1) {
    return next(new AppError(`Item with id ${id} not found`, 404));
  }

  const { name, category, quantity, price } = req.body;
  const existing = inventory[index];

  const updated = {
    ...existing,
    ...(name !== undefined && { name: name.trim() }),
    ...(category !== undefined && { category: category.trim() }),
    ...(quantity !== undefined && { quantity }),
    ...(price !== undefined && { price }),
  };

  inventory[index] = updated;

  res.status(200).json({
    success: true,
    message: "Item updated",
    data: updated,
  });
};

// DELETE /api/inventory/:id
const deleteItem = (req, res, next) => {
  const id = Number(req.params.id);
  const index = inventory.findIndex((i) => i.id === id);

  if (index === -1) {
    return next(new AppError(`Item with id ${id} not found`, 404));
  }

  const [removed] = inventory.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Item deleted",
    data: removed,
  });
};

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
