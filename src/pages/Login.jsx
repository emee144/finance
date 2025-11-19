import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { findUser } from "../utils/storage";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const user = findUser(email);
    if (!user) return alert("User not found. Please register.");
    if (user.password !== password) return alert("Incorrect password!");

    // Store logged-in user
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    alert(`Logged in as ${email}`);
    setEmail("");
    setPassword("");

    navigate("/"); // redirect to Dashboard
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <br/>
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <br/>
        <button type="submit" style={{margin: "20px"}}>Login</button>
      </form>
    </div>
  );
}
