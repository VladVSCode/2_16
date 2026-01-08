let users = [];
let tokens = {};

const findByEmail = (email) => users.find(u => u.email === email);
const getAll = () => users;
const create = ({ username, email, password }) => {
  const newUser = { id: users.length + 1, username, email, password, role: 'user' };
  users.push(newUser);
  return newUser;
};
const checkPassword = (user, password) => user.password === password;
const saveToken = (userId, token) => { tokens[userId] = token; };
const verifyToken = (token) => {
  const entry = Object.entries(tokens).find(([id, t]) => t === token);
  if (!entry) return null;
  const userId = parseInt(entry[0], 10);
  return users.find(u => u.id === userId);
};

module.exports = {
  findByEmail,
  getAll,
  create,
  checkPassword,
  saveToken,
  verifyToken
};
