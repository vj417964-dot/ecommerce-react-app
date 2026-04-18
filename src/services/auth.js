const usersKey = "ecommerce_users";

const getUsers = () => {
  const stored = localStorage.getItem(usersKey);
  return stored ? JSON.parse(stored) : [];
};

const saveUsers = (users) => {
  localStorage.setItem(usersKey, JSON.stringify(users));
};

export const signupUser = async ({ username, password }) => {
  const users = getUsers();
  if (users.some((user) => user.username === username)) {
    throw new Error("A user with that name already exists.");
  }

  const newUser = { username, password }; // Mock user store
  saveUsers([...users, newUser]);
  return { username: newUser.username };
};

export const loginUser = async ({ username, password }) => {
  const users = getUsers();
  const user = users.find((item) => item.username === username && item.password === password);

  if (!user) {
    throw new Error("Invalid credentials. Please check your name and password.");
  }

  return { username: user.username };
};
