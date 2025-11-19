import { useState } from "react";
import { saveIncome } from "../utils/storage";

export default function AddIncome() {
  const [amount, setAmount] = useState("");
  const [source, setSource] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!amount || !source) return alert("Amount and source are required");

    saveIncome({
      id: Date.now(),
      amount: parseFloat(amount),
      source,
      date: new Date().toISOString().split("T")[0],
    });

    setAmount("");
    setSource("");
    alert("Income added!");
  };

  return (
    <div>
      <h1>Add Income</h1>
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
          placeholder="Source"
          value={source}
          onChange={(e) => setSource(e.target.value)}
          required
        />
        <button type="submit">Add Income</button>
      </form>
    </div>
  );
}
