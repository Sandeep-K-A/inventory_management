const express = require("express");
const router = express.Router();

const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require("../controllers/inventoryController");

const {
  validateCreate,
  validateUpdate,
  validateIdParam,
} = require("../middleware/validation");

router.get("/", getAllItems);
router.get("/:id", validateIdParam, getItemById);

router.post("/", validateCreate, createItem);
router.put("/:id", validateIdParam, validateUpdate, updateItem);
router.delete("/:id", validateIdParam, deleteItem);

module.exports = router;
