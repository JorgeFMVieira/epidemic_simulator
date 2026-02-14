import React, { useState } from "react";

interface SimulationParams {
  name: string;
  population: number;
  initialInfected: number;
  beta: number;
  gamma: number;
  duration: number;
}

interface SimulationResult {
  time: number;
  S: number;
  I: number;
  R: number;
  Rt: number;
}

export default function SimulationForm({
  onRunSimulation,
}: {
  onRunSimulation: (params: SimulationParams, results: SimulationResult[], name: string) => void;
}) {
  const [params, setParams] = useState<SimulationParams>({
    name: "Nova Simulação",
    population: 1000,
    initialInfected: 1,
    beta: 0.3,
    gamma: 0.1,
    duration: 50,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setParams({
      ...params,
      [e.target.name]: e.target.type === "number" ? Number(e.target.value) : e.target.value,
    });
  };

  const validateParams = () => {
    if (params.population <= 0) return "População deve ser maior que 0";
    if (params.initialInfected <= 0 || params.initialInfected > params.population)
      return "Infetados iniciais inválidos";
    if (params.beta < 0) return "Taxa β inválida";
    if (params.gamma < 0) return "Taxa γ inválida";
    if (params.duration < 1) return "Duração mínima é 1";
    if (!params.name.trim()) return "Nome da simulação obrigatório";
    return null;
  };

  const runSimulation = () => {
    const error = validateParams();
    if (error) {
      alert(error);
      return;
    }

    const { population, initialInfected, beta, gamma, duration } = params;
    let S = population - initialInfected;
    let I = initialInfected;
    let R = 0;
    const results: SimulationResult[] = [];

    for (let t = 0; t <= duration; t++) {
      const Rt = I > 0 ? (beta * S) / (population * gamma) : 0;
      results.push({ time: t, S, I, R, Rt });

      const newInfected = Math.min(S, Math.round(beta * S * I / population));
      const newRecovered = Math.min(I, Math.round(gamma * I));

      S -= newInfected;
      I += newInfected - newRecovered;
      R += newRecovered;
    }

    onRunSimulation(params, results, params.name);
  };

  return (
    <div className="sim-form">
      <h2>Configuração da Simulação</h2>
      <label>Nome:</label>
      <input type="text" name="name" value={params.name} onChange={handleChange} />

      {["population", "initialInfected", "beta", "gamma", "duration"].map((field) => (
        <div key={field}>
          <label>{field}</label>
          <input
            type="number"
            step={field.includes("beta") || field.includes("gamma") ? 0.01 : 1}
            name={field}
            value={params[field as keyof SimulationParams]}
            onChange={handleChange}
          />
        </div>
      ))}

      <button onClick={runSimulation}>Executar</button>
    </div>
  );
}
