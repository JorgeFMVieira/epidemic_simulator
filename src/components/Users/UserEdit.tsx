import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUser, updateUser } from "../../api/users";
import { AuthContext } from "../../context/AuthContext";
import { User } from "../../types/types";
import "./User.css";

export default function UserEdit() {
  const { token } = useContext(AuthContext);
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (token && id) getUser(Number(id), token).then(setUser);
  }, [token, id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (user && token) {
      await updateUser(user.id, { name: user.name, email: user.email }, token);
      navigate("/users");
    }
  };

  if (!user) return <p>Carregando...</p>;

  return (
    <div className="users-container">
      <h1>Editar User</h1>
      <form onSubmit={handleSubmit} className="users-form">
        <label>Name:</label>
        <input type="text" value={user.name} onChange={e => setUser({ ...user, name: e.target.value })} />
        <label>Email:</label>
        <input type="email" value={user.email} onChange={e => setUser({ ...user, email: e.target.value })} />
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
