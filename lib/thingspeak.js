// lib/thingspeak.js
// Field mapping for your Smart Agri channel:
// Field 1 = soil_moisture (%)
// Field 2 = ph_level (0-14)
// Field 3 = soil_temp (°C)
// Field 4 = air_temp_bmp (°C)
// Field 5 = pressure (hPa)
// Field 6 = altitude (m)
// Field 7 = dht_temp (°C)
// Field 8 = humidity (%)

const CHANNEL_ID = process.env.THINGSPEAK_CHANNEL_ID;
const READ_API_KEY = process.env.THINGSPEAK_READ_API_KEY;

export async function getLatestReading() {
  const url = `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds/last.json?api_key=${READ_API_KEY}`;
  const res = await fetch(url, { next: { revalidate: 15 } });
  if (!res.ok) throw new Error("Failed to fetch latest reading");
  const data = await res.json();
  return parseEntry(data);
}

export async function getHistoricalReadings(results = 60) {
  const url = `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds.json?api_key=${READ_API_KEY}&results=${results}`;
  const res = await fetch(url, { next: { revalidate: 30 } });
  if (!res.ok) throw new Error("Failed to fetch historical readings");
  const data = await res.json();
  return data.feeds.map(parseEntry);
}

function parseEntry(entry) {
  return {
    created_at: entry.created_at,
    soil_moisture: parseFloat(entry.field1) || 0,
    ph_level: parseFloat(entry.field2) || 0,
    soil_temp: parseFloat(entry.field3) || 0,
    air_temp_bmp: parseFloat(entry.field4) || 0,
    pressure: parseFloat(entry.field5) || 0,
    altitude: parseFloat(entry.field6) || 0,
    dht_temp: parseFloat(entry.field7) || 0,
    humidity: parseFloat(entry.field8) || 0,
  };
}
