import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { getSimulationHistory, saveSimulation } from "../../api/simulation";
import SimulationForm from "./SimulationForm";
import SimulationChart from "./SimulationChart";
import "./Simulation.css";

export default function SimulationPage() {
  const { token, user } = useContext(AuthContext);
  const [history, setHistory] = useState<any[]>([]);
  const [currentSim, setCurrentSim] = useState<any>(null);

  useEffect(() => {
    if (token && user?.id) {
      getSimulationHistory(user.id, token)
        .then(setHistory)
        .catch(console.error);
    }
  }, [token, user]);

  const handleRunSimulation = async (params: any, results: any, name: string) => {
    setCurrentSim({ params, results, name });
    console.log(params, results, name);

    if (token && user?.id) {
      try {
        const simId = await saveSimulation(user.id, token, params, results, name);
        console.log("Simulação salva com ID:", simId);

        const updatedHistory = await getSimulationHistory(user.id, token);
        setHistory(updatedHistory);
      } catch (err) {
        console.error("Erro ao salvar simulação:", err);
      }
    }
  };

  useEffect(() => {
    console.log("Simulação atual:", history);
  }, [history])

  return (
    <div className="sim-page-container">
      <h1 className="page-title">Simulação Epidémica Avançada (SIR)</h1>

      <div className="sim-grid">
        <SimulationForm onRunSimulation={handleRunSimulation} />

        {currentSim && (
          <div className="current-sim">
            <h2>Resultados: {currentSim.name}</h2>
            <SimulationChart data={currentSim.results} />
          </div>
        )}
      </div>

      <div className="history-section">
        <h2>Histórico de Simulações</h2>
        {history.length === 0 && <p>Nenhuma simulação salva ainda.</p>}
        {history.map((sim, idx) => (
          <div key={idx} className="history-item">
            <h4>{sim.name}</h4>
            <div className="history-params">
              <span>População: {sim.parameters.population}</span>
              <span>Infetados Iniciais: {sim.parameters.initialInfected}</span>
              <span>β: {sim.parameters.beta} | γ: {sim.parameters.gamma}</span>
              <span>Duração: {sim.parameters.duration}</span>
            </div>
            <SimulationChart data={sim.results} />
          </div>
        ))}
      </div>
    </div>
  );
}
