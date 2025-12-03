import React from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  color: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon,
  color,
}) => {
  const isPositive = change >= 0;

  return (
    <div
      style={{
        flex: 1,
        padding: "24px",
        borderRadius: "16px",
        background: color,
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "transform 0.2s, box-shadow 0.2s",
      }}
      className="hover:scale-[1.02] hover:shadow-lg"
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div
          style={{
            width: "48px",
            height: "48px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
          }}
        >
          {icon}
        </div>
        <span style={{ fontWeight: 600, fontSize: "16px", color: "#333" }}>
          {title}
        </span>
      </div>

      <h2 style={{ margin: "16px 0", fontSize: "32px", fontWeight: 700, color: "#111" }}>
        {value}
      </h2>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          color: isPositive ? "#16a34a" : "#dc2626",
          fontSize: "14px",
          fontWeight: 500,
        }}
      >
        {isPositive ? <ArrowUp size={18} /> : <ArrowDown size={18} />}
        <span>{Math.abs(change)}%</span>
        <span style={{ color: "#555", marginLeft: "6px" }}>from last month</span>
      </div>
    </div>
  );
};
