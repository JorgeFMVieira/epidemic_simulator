import React, { useContext, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthContext } from "./context/AuthContext";

import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import UsersList from "./components/Users/UsersList";
import UserEdit from "./components/Users/UserEdit";
import SimulationPage from "./components/Simulations/SimulationPage";

export default function AppRoutes() {
  const { token } = useContext(AuthContext);

  if (!token) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      {/* Users */}
      <Route path="/users" element={<UsersList />} />
      <Route path="/users/edit/:id" element={<UserEdit />} />

      {/* Simulation */}
      <Route path="/simulations" element={<SimulationPage />} />
      <Route path="*" element={<Navigate to="/users" replace />} />
    </Routes>
  );
}
