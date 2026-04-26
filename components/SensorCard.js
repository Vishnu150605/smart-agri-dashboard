"use client";

export default function SensorCard({ label, value, unit, type, badge, badgeType, icon }) {
  return (
    <div className={`card ${type}`}>
      <div className="stat-label">{icon} {label}</div>
      <div className="stat-value">{value ?? "—"}</div>
      <div className="stat-unit">{unit}</div>
      {badge && (
        <div className={`badge ${badgeType || "good"}`}>{badge}</div>
      )}
    </div>
  );
}
