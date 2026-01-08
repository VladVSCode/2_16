let products = [];

const getAll = () => products;
const create = ({ name, description, price, category, quantity, createdBy }) => {
  const newProduct = {
    id: products.length + 1,
    name,
    description,
    price,
    category,
    quantity: quantity || 0,
    createdBy
  };
  products.push(newProduct);
  return newProduct;
};

// Для перевірки токена (спрощено, як у users.js)
const verifyToken = (token) => {
  return null; // тут можна інтегрувати з users.js
};

module.exports = {
  getAll,
  create,
  verifyToken
};
