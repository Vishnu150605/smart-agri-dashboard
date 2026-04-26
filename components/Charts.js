"use client";

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from "recharts";

function formatTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export function SoilChart({ data }) {
  const chartData = data.map((d) => ({
    time: formatTime(d.created_at),
    "Moisture %": d.soil_moisture,
    "pH": d.ph_level,
  }));

  return (
    <div className="chart-card">
      <div className="section-title">Soil conditions — last 60 readings</div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData} margin={{ top: 4, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ede8df" />
          <XAxis dataKey="time" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#7a6e65" }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#7a6e65" }} />
          <Tooltip contentStyle={{ fontFamily: "DM Mono", fontSize: 12, border: "1px solid #ede8df", borderRadius: 2 }} />
          <Legend wrapperStyle={{ fontFamily: "DM Mono", fontSize: 11 }} />
          <Line type="monotone" dataKey="Moisture %" stroke="#3d2b1f" strokeWidth={1.5} dot={false} />
          <Line type="monotone" dataKey="pH" stroke="#b5651d" strokeWidth={1.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TempChart({ data }) {
  const chartData = data.map((d) => ({
    time: formatTime(d.created_at),
    "Soil °C": d.soil_temp,
    "Air BMP °C": d.air_temp_bmp,
    "Air DHT °C": d.dht_temp,
  }));

  return (
    <div className="chart-card">
      <div className="section-title">Temperature — last 60 readings</div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData} margin={{ top: 4, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ede8df" />
          <XAxis dataKey="time" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#7a6e65" }} interval="preserveStartEnd" />
          <YAxis tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#7a6e65" }} />
          <Tooltip contentStyle={{ fontFamily: "DM Mono", fontSize: 12, border: "1px solid #ede8df", borderRadius: 2 }} />
          <Legend wrapperStyle={{ fontFamily: "DM Mono", fontSize: 11 }} />
          <Line type="monotone" dataKey="Soil °C"   stroke="#3d2b1f" strokeWidth={1.5} dot={false} />
          <Line type="monotone" dataKey="Air BMP °C" stroke="#c9873a" strokeWidth={1.5} dot={false} />
          <Line type="monotone" dataKey="Air DHT °C" stroke="#7ab8c8" strokeWidth={1.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function HumidityChart({ data }) {
  const chartData = data.map((d) => ({
    time: formatTime(d.created_at),
    "Humidity %": d.humidity,
    "Pressure hPa": d.pressure,
  }));

  return (
    <div className="chart-card">
      <div className="section-title">Humidity & Pressure — last 60 readings</div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={chartData} margin={{ top: 4, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ede8df" />
          <XAxis dataKey="time" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#7a6e65" }} interval="preserveStartEnd" />
          <YAxis yAxisId="left" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#7a6e65" }} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 10, fontFamily: "DM Mono", fill: "#7a6e65" }} />
          <Tooltip contentStyle={{ fontFamily: "DM Mono", fontSize: 12, border: "1px solid #ede8df", borderRadius: 2 }} />
          <Legend wrapperStyle={{ fontFamily: "DM Mono", fontSize: 11 }} />
          <Line yAxisId="left"  type="monotone" dataKey="Humidity %"   stroke="#5b8fa8" strokeWidth={1.5} dot={false} />
          <Line yAxisId="right" type="monotone" dataKey="Pressure hPa" stroke="#7a6e65" strokeWidth={1.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
