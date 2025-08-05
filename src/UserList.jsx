// src/UserList.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to fetch users");
        setLoading(false);
      });
  }, []);

  if (loading) return <p style={styles.loading}>Loading users...</p>;
  if (error) return <p style={styles.error}>{error}</p>;

  return (
    <div style={styles.container}>
      <h1>User List</h1>
      <ul style={styles.list}>
        {listOfUser.map((user) => (
          <li key={user.id} style={styles.listItem}>
            <strong>{user.name}</strong> ({user.username}) — {user.email}
            <br />
            <small>{user.address.city}, {user.address.street}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 700,
    margin: "2rem auto",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "1rem",
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  list: {
    listStyleType: "none",
    paddingLeft: 0,
  },
  listItem: {
    padding: "0.7rem 1rem",
    borderBottom: "1px solid #ddd",
  },
  loading: {
    textAlign: "center",
    marginTop: "2rem",
  },
  error: {
    textAlign: "center",
    color: "red",
    marginTop: "2rem",
  },
};
