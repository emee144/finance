import { useState } from "react";
import { saveExpense } from "../utils/storage";

export default function AddExpense() {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !category) return alert("Amount and category are required");

    saveExpense({
      id: Date.now(), // simple unique id
      amount: parseFloat(amount),
      category,
      note,
      date: new Date().toISOString().split("T")[0],
    });

    // reset form
    setAmount("");
    setCategory("");
    setNote("");
    alert("Expense added!");
  };

  return (
    <div>
      <h1>Add Expense</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Note (optional)"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}
