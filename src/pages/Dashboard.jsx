import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getExpenses, getIncome } from "../utils/storage";
import "./Dashboard.css";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setExpenses(getExpenses());
    setIncome(getIncome());
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    setUser(loggedInUser);
  }, []);

  const totalExpenses = expenses.reduce((acc, e) => acc + Number(e.amount), 0);
  const totalIncome = income.reduce((acc, i) => acc + Number(i.amount), 0);
  const balance = totalIncome - totalExpenses;

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <div>

      <button onClick={handleLogout} style={{ margin: "20px", padding: "10px 20px", top: 0 }}>
        Logout
      </button>

      <h1>Dashboard</h1>
      {user && <h2>Welcome, {user.email}</h2>}
     <div className="cards">
        <div className="card income-card">
          <h2>Total Income</h2>
          <p>₦{totalIncome}</p>
        </div>
        <div className="card expenses-card">
          <h2>Total Expenses</h2>
          <p>₦{totalExpenses}</p>
        </div>
        <div className="card balance-card">
          <h2>Balance</h2>
          <p>₦{balance}</p>
        </div>
      </div>

      <h2>Recent Transactions</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Type</th>
            <th>Category / Source</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {expenses.slice(-5).reverse().map((e) => (
            <tr key={e.id}>
              <td>{e.date}</td>
              <td>Expense</td>
              <td>{e.category}</td>
              <td>₦{e.amount}</td>
            </tr>
          ))}
          {income.slice(-5).reverse().map((i) => (
            <tr key={i.id}>
              <td>{i.date}</td>
              <td>Income</td>
              <td>{i.source}</td>
              <td>₦{i.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
