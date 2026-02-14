// src/api/users.ts
import { User } from "../types/types";

const API_URL = "http://localhost:5000/users";

export async function getUsers(token: string): Promise<User[]> {
  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Erro ao buscar users");
  }

  return res.json();
}

export async function getUser(id: number, token: string): Promise<User> {
  const res = await fetch(`${API_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Erro ao buscar user");
  }

  return res.json();
}

export async function updateUser(id: number, data: Partial<User>, token: string): Promise<any> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Erro ao atualizar user");
  }

  return res.json();
}

export async function deleteUser(id: number, token: string): Promise<any> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error("Erro ao apagar user");
  }

  return res.json();
}
