import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const ApiConnect = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then(setUsers);
  }, []);
  return (
    <div>
      API Connect Component
      <Link to={`/api/${users.id}`}>
        <ul>
          {users.map((user, index) => (
            <Card key={index}>
              <p>{user.name}</p>
              <p>{user.username}</p>
              <p>{user.email}</p>
              <p>{user.phone}</p>
            </Card>
          ))}
        </ul>
      </Link>
    </div>
  );
};
const Card = styled.div`
  border: 1px solid lightgray;
  border-radius: 8px;
  padding: 10px;
  margin: 10px;
`;

export default ApiConnect;
