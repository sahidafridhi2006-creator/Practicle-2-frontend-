import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // 🔹 State for counter
  const [count, setCount] = useState(0);

  // 🔹 State for users API
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 Side effect: update document title when count changes
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // 🔹 Side effect: fetch users (runs once)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="container">
      <h1>React useState & useEffect Demo</h1>

      {/* 🔹 Counter Section */}
      <div className="card">
        <h2>Counter</h2>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        <button onClick={() => setCount(count - 1)}>Decrease</button>
      </div>

      {/* 🔹 Users Section */}
      <div className="card">
        <h2>User List (API)</h2>

        {loading && <p>Loading users...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong> — {user.email}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;