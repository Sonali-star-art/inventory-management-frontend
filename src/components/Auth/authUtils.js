// src/components/Auth/authUtils.js

// Save user
export const saveUser = (user) => {
  localStorage.setItem("users", JSON.stringify(user));
};

// Get all users
export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

// Add new user
export const addUser = (newUser) => {
  const users = getUsers();
  users.push(newUser);
  saveUser(users);
};

// Validate login
export const validateLogin = (email, password) => {
  const users = getUsers();
  const found = users.find(
    (u) => u.email === email && u.password === password
  );
  return found ? true : false;
};

// Check login ID exists
export const isLoginIdExists = (loginId) => {
  const users = getUsers();
  return users.some((u) => u.loginId === loginId);
};

// Check email exists
export const isEmailExists = (email) => {
  const users = getUsers();
  return users.some((u) => u.email === email);
};
