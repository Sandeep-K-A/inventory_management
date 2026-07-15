let inventory = [
  {
    id: 1,
    name: "Wireless Mouse",
    category: "Electronics",
    quantity: 50,
    price: 799,
  },
  { id: 2, name: "Notebook", category: "Stationery", quantity: 200, price: 40 },
  {
    id: 3,
    name: "Office Chair",
    category: "Furniture",
    quantity: 15,
    price: 5499,
  },
];

let nextId = 4;

const getNextId = () => nextId++;

module.exports = {
  inventory,
  getNextId,
};
