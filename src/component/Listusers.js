import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Listusers.css";

const Listusers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []); // ✅ important pour éviter la boucle infinie

  return (
    <div className="container">
      <h1 className="title">Liste des utilisateurs</h1>

      <div className="card-container">
        {users.map((user) => (
          <div className="card" key={user.id}>
            <h3>{user.name}</h3>
            <p><strong>Email :</strong> {user.email}</p>
            <p><strong>Téléphone :</strong> {user.phone}</p>
            <p><strong>Ville :</strong> {user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Listusers;
