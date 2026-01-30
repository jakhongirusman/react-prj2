import { Input } from "@mui/material";
import React, { useEffect, useState } from "react";
import styled from "styled-components";

const AdvancedApi = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const keyword = search.toLowerCase();
    return (
      user.name.toLowerCase().includes(keyword) ||
      user.email.toLowerCase().includes(keyword) ||
      user.username.toLowerCase().includes(keyword) ||
      user.phone.toLowerCase().includes(keyword)
    );
  });
  return (
    <div style={{ display: "block", padding: "20px" }}>
      <h1
        style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        Advanced API Component
      </h1>
      <Input
        style={{ height: "30px", width: "250px", padding: "20px" }}
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {loading && <img src="loading.gif" alt="Loading..." />}
      {filteredUsers.length === 0 && <h2>No users found.</h2>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <ul>
        {filteredUsers.map((user, index) => (
          <Card key={index}>
            <p>{user.name}</p>
            <p>{user.username}</p>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </Card>
        ))}
      </ul>
    </div>
  );
};
const Card = styled.div`
  border: 1px solid lightgray;
  background-color: #f9f9f9;
  border-radius: 8px;
  padding: 10px;
  margin: 10px;
`;

export default AdvancedApi;
