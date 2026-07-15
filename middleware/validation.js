const { AppError } = require("./errorHandler");

function collectErrors(body, isUpdate) {
  const errors = [];
  const { name, category, quantity, price } = body;

  const shouldCheckName = !isUpdate || name !== undefined;
  if (shouldCheckName) {
    if (typeof name !== "string" || name.trim().length === 0) {
      errors.push("name is required and must be a non-empty string");
    }
  }

  const shouldCheckCategory = !isUpdate || category !== undefined;
  if (shouldCheckCategory) {
    if (typeof category !== "string" || category.trim().length === 0) {
      errors.push("category is required and must be a non-empty string");
    }
  }

  const shouldCheckQuantity = !isUpdate || quantity !== undefined;
  if (shouldCheckQuantity) {
    if (
      typeof quantity !== "number" ||
      Number.isNaN(quantity) ||
      quantity < 0
    ) {
      errors.push("quantity is required and must be a number >= 0");
    }
  }

  const shouldCheckPrice = !isUpdate || price !== undefined;
  if (shouldCheckPrice) {
    if (typeof price !== "number" || Number.isNaN(price) || price < 0) {
      errors.push("price is required and must be a number >= 0");
    }
  }

  return errors;
}

const validateCreate = (req, res, next) => {
  const errors = collectErrors(req.body, false); //false for create

  if (errors.length > 0) {
    const message = "Validation failed: " + errors.join("; ");
    return next(new AppError(message, 400)); // 400 = Bad Request
  }

  next();
};

const validateUpdate = (req, res, next) => {
  const bodyIsEmpty = !req.body || Object.keys(req.body).length === 0;
  if (bodyIsEmpty) {
    return next(
      new AppError("Request body cannot be empty for an update", 400),
    );
  }

  const errors = collectErrors(req.body, true); // true for update

  if (errors.length > 0) {
    const message = "Validation failed: " + errors.join("; ");
    return next(new AppError(message, 400));
  }

  next();
};

const validateIdParam = (req, res, next) => {
  const id = Number(req.params.id);

  const isValidId = Number.isInteger(id) && id > 0;
  if (!isValidId) {
    return next(new AppError("id param must be a positive integer", 400));
  }

  next();
};

module.exports = { validateCreate, validateUpdate, validateIdParam };
