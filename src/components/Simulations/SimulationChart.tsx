import React from "react";
import { Line } from "react-chartjs-2";
import { Chart, registerables } from "chart.js";

Chart.register(...registerables);

interface SimulationResult {
  day: number;
  S: number;
  I: number;
  R: number;
  Rt: number;
}

export default function SimulationChart({ data }: { data: SimulationResult[] }) {
  const chartData = {
    labels: data.map((d) => d.day),
    datasets: [
      { label: "Suscetíveis", data: data.map((d) => d.S), borderColor: "blue", fill: false },
      { label: "Infetados", data: data.map((d) => d.I), borderColor: "red", fill: false },
      { label: "Recuperados", data: data.map((d) => d.R), borderColor: "green", fill: false },
      { label: "Rt", data: data.map((d) => d.Rt), borderColor: "orange", borderDash: [5, 5], fill: false },
    ],
  };

  return <Line data={chartData} />;
}
