import React, { useEffect, useState, useContext } from "react";
import { getUsers, deleteUser } from "../../api/users";
import { User } from "../../types/types";
import { AuthContext } from "../../context/AuthContext";
import { Link } from "react-router-dom";
import "./User.css";

export default function UsersList() {
  const { token } = useContext(AuthContext);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    if (token) getUsers(token).then(setUsers);
  }, [token]);

  const handleDelete = async (id: number) => {
    if (window.confirm("Tem a certeza?")) {
      await deleteUser(id, token!);
      setUsers(users.filter(u => u.id !== id));
    }
  };

  return (
    <div className="users-container">
      <h1>Users</h1>
      <table className="users-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <Link to={`/users/edit/${u.id}`} className="users-edit">Editar</Link>
                <button onClick={() => handleDelete(u.id)} className="users-delete">Apagar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
