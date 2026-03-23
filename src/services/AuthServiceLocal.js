const USERS_KEY = "users";
const LOGGED_IN_USER = "loggedInUser";

export const signup = (user) => {
  let users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

  const exists = users.find(u => u.email === user.email);
  if (exists) {
    return { success: false, message: "User already exists" };
  }

  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true };
};

export const login = (email, password) => {
  let users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (!user) {
    return { success: false, message: "Invalid credentials" };
  }

  localStorage.setItem(LOGGED_IN_USER, JSON.stringify(user));

  return { success: true };
};

export const logout = () => {
  localStorage.removeItem(LOGGED_IN_USER);
};

export const isAuthenticated = () => {
  return !!localStorage.getItem(LOGGED_IN_USER);
};

export const resetPassword = (email, newPassword) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const index = users.findIndex(u => u.email === email);

  if (index === -1) {
    return { success: false, message: "User not found" };
  }

  users[index].password = newPassword;

  localStorage.setItem("users", JSON.stringify(users));

  return { success: true };
};