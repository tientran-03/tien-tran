import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";
import { ShoppingBag, Users, ShoppingCart, Mail } from "lucide-react";
import { StatCard } from "../statcart/start-cart";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export const AnalyticsDashboard: React.FC = () => {
  const stats = [
    {
      title: "Weekly sales",
      value: "714k",
      change: 2.6,
      icon: <ShoppingBag />,
      color: "#e0f2fe",
    },
    {
      title: "New users",
      value: "1.35m",
      change: -0.1,
      icon: <Users />,
      color: "#f3e8ff",
    },
    {
      title: "Purchase orders",
      value: "1.72m",
      change: 2.8,
      icon: <ShoppingCart />,
      color: "#fef9c3",
    },
    {
      title: "Messages",
      value: "234",
      change: 3.6,
      icon: <Mail />,
      color: "#fee2e2",
    },
  ];

  const pieData = {
    labels: ["America", "Asia", "Europe", "Africa"],
    datasets: [
      {
        label: "Current Visits",
        data: [43.8, 31.3, 18.8, 6.3],
        backgroundColor: ["#3b82f6", "#facc15", "#0ea5e9", "#ef4444"],
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };

  const barData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
    datasets: [
      {
        label: "Team A",
        data: [42, 30, 20, 35, 65, 66, 35, 22, 50],
        backgroundColor: "#3b82f6",
        borderRadius: 6,
      },
      {
        label: "Team B",
        data: [50, 68, 46, 65, 40, 36, 23, 70, 25],
        backgroundColor: "#facc15",
        borderRadius: 6,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" as const },
      title: {
        display: true,
        text: "Website visits (+43% than last year)",
      },
    },
    scales: { y: { beginAtZero: true } },
  };

  return (
    <div style={{ padding: "20px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))",
          gap: "30px",
        }}
      >
        <div
          style={{
            padding: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderRadius: "12px",
            background: "#fff",
          }}
        >
          <h3 style={{ textAlign: "center" }}>Current Visits</h3>
          <div style={{ width: "100%", height: "300px" }}>
            <Pie data={pieData} options={pieOptions} />
          </div>
        </div>
        <div
          style={{
            padding: "20px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            borderRadius: "12px",
            background: "#fff",
          }}
        >
          <div style={{ width: "100%", height: "300px" }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>
    </div>
  );
};
