// src/api/simulation.ts
interface Simulation {
  id: number;
  name: string;
  user_id: number;
}

interface Parameter {
  name: string;
  value: string | number;
}

interface Result {
  name: string;
  value: string | number;
}

const API_URL = "http://localhost:5000/simulations";

export async function getSimulations(token: string): Promise<Simulation[]> {
  const res = await fetch(API_URL, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Erro ao buscar simulações");
  return res.json();
}

export async function getSimulation(id: number, token: string) {
  const res = await fetch(`${API_URL}/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Erro ao buscar simulação");
  return res.json();
}

export async function createSimulation(
  data: { name: string; user_id: number; simulationstatus_id?: number },
  token: string
) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      ...data,
      simulationstatus_id: data.simulationstatus_id ?? 1, // default 1
    }),
  });
  
  if (!res.ok) throw new Error("Erro ao criar simulação");
  const result = await res.json();
  return result.simulation_id ?? result.id;
}

export async function getSimulationHistory(id: number, token: string) {
  const res = await fetch(`${API_URL}/history/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Erro ao buscar histórico");
  return res.json();
}

// src/api/simulation.ts
export const saveSimulation = async (
  userId: number,
  token: string,
  parameters: any,
  results: any,
  name: string
) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name,
      user_id: userId,
      parameters,
      results,
      simulationstatus_id: 1, // default
    }),
  });

  if (!res.ok) throw new Error("Erro ao salvar simulação");
  const data = await res.json();
  return data.simulation_id ?? data.id;
};
