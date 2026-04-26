import { getLatestReading, getHistoricalReadings } from "../lib/thingspeak";
import SensorCard from "../components/SensorCard";
import { SoilChart, TempChart, HumidityChart } from "../components/Charts";

// Helper: soil moisture badge
function soilBadge(pct) {
  if (pct >= 70) return { label: "WET — no irrigation needed", type: "warn" };
  if (pct >= 40) return { label: "GOOD — optimal moisture", type: "good" };
  if (pct >= 20) return { label: "LOW — monitor closely", type: "warn" };
  return { label: "DRY — irrigate now", type: "danger" };
}

// Helper: pH badge
function phBadge(ph) {
  if (ph < 5.5) return { label: "TOO ACIDIC — consider liming", type: "danger" };
  if (ph <= 7.5) return { label: "OPTIMAL for most crops", type: "good" };
  return { label: "TOO ALKALINE — consider acidifying", type: "warn" };
}

// Helper: humidity badge
function humidityBadge(h) {
  if (h < 30) return { label: "LOW humidity", type: "warn" };
  if (h <= 70) return { label: "COMFORTABLE range", type: "good" };
  return { label: "HIGH humidity", type: "warn" };
}

export default async function Dashboard() {
  let latest = null;
  let history = [];
  let error = null;

  try {
    [latest, history] = await Promise.all([
      getLatestReading(),
      getHistoricalReadings(60),
    ]);
  } catch (e) {
    error = e.message;
  }

  const soil  = latest ? soilBadge(latest.soil_moisture) : null;
  const ph    = latest ? phBadge(latest.ph_level) : null;
  const hum   = latest ? humidityBadge(latest.humidity) : null;
  const ts    = latest?.created_at
    ? new Date(latest.created_at).toLocaleString()
    : null;

  return (
    <div style={{ position: "relative", zIndex: 1, minHeight: "100vh" }}>
      {/* Header */}
      <header style={{
        borderBottom: "1px solid rgba(61,43,31,0.1)",
        padding: "1.5rem 2rem",
        background: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "0.75rem",
      }}>
        <div>
          <h1 style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.75rem",
            fontWeight: 300,
            letterSpacing: "-0.02em",
            color: "var(--soil)",
          }}>
            Smart Agri
          </h1>
          <p style={{
            fontSize: "0.65rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--muted)",
            marginTop: "2px",
          }}>
            Field sensor dashboard
          </p>
        </div>

        <div style={{ textAlign: "right" }}>
          {ts && (
            <p className="timestamp">
              <span className="live-dot" />
              Last reading: {ts}
            </p>
          )}
          {error && (
            <p style={{ color: "#9b3030", fontSize: "0.7rem" }}>
              ⚠ {error}
            </p>
          )}
        </div>
      </header>

      {/* Main content */}
      <main style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>

        {/* Sensor cards grid */}
        <div className="dashboard-grid" style={{ marginBottom: "2rem" }}>
          <SensorCard
            label="Soil moisture"
            icon="🌱"
            value={latest ? latest.soil_moisture : null}
            unit="%"
            type="soil"
            badge={soil?.label}
            badgeType={soil?.type}
          />
          <SensorCard
            label="Soil pH"
            icon="🧪"
            value={latest ? latest.ph_level.toFixed(2) : null}
            unit="pH"
            type="ph"
            badge={ph?.label}
            badgeType={ph?.type}
          />
          <SensorCard
            label="Soil temperature"
            icon="🌡"
            value={latest ? latest.soil_temp.toFixed(1) : null}
            unit="°C  ·  DS18B20"
            type="temp"
          />
          <SensorCard
            label="Air temperature"
            icon="🌤"
            value={latest ? latest.air_temp_bmp.toFixed(1) : null}
            unit="°C  ·  BMP180"
            type="air"
          />
          <SensorCard
            label="Atmospheric pressure"
            icon="📊"
            value={latest ? latest.pressure.toFixed(1) : null}
            unit="hPa"
            type="pressure"
          />
          <SensorCard
            label="Altitude"
            icon="⛰"
            value={latest ? latest.altitude.toFixed(0) : null}
            unit="m  ·  BMP180"
            type="pressure"
          />
          <SensorCard
            label="Air temperature"
            icon="💧"
            value={latest ? latest.dht_temp.toFixed(1) : null}
            unit="°C  ·  DHT22"
            type="temp"
          />
          <SensorCard
            label="Humidity"
            icon="🌫"
            value={latest ? latest.humidity.toFixed(1) : null}
            unit="%  ·  DHT22"
            type="humidity"
            badge={hum?.label}
            badgeType={hum?.type}
          />
        </div>

        {/* Charts */}
        {history.length > 0 && (
          <>
            <SoilChart data={history} />
            <TempChart data={history} />
            <HumidityChart data={history} />
          </>
        )}

        {history.length === 0 && !error && (
          <div style={{
            textAlign: "center",
            padding: "3rem",
            color: "var(--muted)",
            fontSize: "0.8rem",
            letterSpacing: "0.08em",
          }}>
            No historical data yet — start your Wokwi simulation to populate charts.
          </div>
        )}

      </main>

      {/* Footer */}
      <footer style={{
        borderTop: "1px solid rgba(61,43,31,0.08)",
        padding: "1rem 2rem",
        fontSize: "0.6rem",
        color: "var(--muted)",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        display: "flex",
        justifyContent: "space-between",
      }}>
        <span>Smart Agri · Pico W · ThingSpeak</span>
        <span>Auto-refreshes every 15s via Next.js ISR</span>
      </footer>
    </div>
  );
}
