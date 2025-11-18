import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function New() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();


  try {
      const res = await fetch("/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json(); // must read JSON here

      if (res.ok && !data.error) {
        setMessage(`Welcome, ${data.email}!`);

        setTimeout(() => navigate(`/chat?id=${data.id}&name=${data.email}`), 500);
      } else {
        console.error(data.error);
        setError(data.error || "An error occurred");
      }

    } catch (err) {
      console.error(err);
      setError(err || "An error occurred");
    }
  }


  return (
    <div className="form-container">
      <h1 className="form-title">Enter to chat</h1>

      <form onSubmit={handleSubmit} className="form-box">
        <input
          className="form-input"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="form-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="form-btn">
          Enter
        </button>
      </form>

      {message && <p className="form-message">{message}</p>}
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
