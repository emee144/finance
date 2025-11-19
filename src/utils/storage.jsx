// ======================= Expenses =====================
export const getExpenses = () => {
  return JSON.parse(localStorage.getItem("expenses")) || [];
};

export const saveExpense = (expense) => {
  const expenses = getExpenses();
  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));
};

// ======================= Income =======================
export const getIncome = () => {
  return JSON.parse(localStorage.getItem("income")) || [];
};

export const saveIncome = (income) => {
  const incomes = getIncome();
  incomes.push(income);
  localStorage.setItem("income", JSON.stringify(incomes));
};

// ======================= Users =======================
export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

export const saveUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));
};

export const findUser = (email) => {
  const users = getUsers();
  return users.find((u) => u.email === email);
};
