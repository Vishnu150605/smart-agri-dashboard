# Smart Agri Dashboard

Real-time agricultural sensor dashboard built with Next.js, fetching data from ThingSpeak.

## Sensors monitored
- Soil moisture & pH
- Soil temperature (DS18B20)
- Air temperature, pressure & altitude (BMP180)
- Air temperature & humidity (DHT22)

## Local setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy the env template and fill in your ThingSpeak credentials:
   ```bash
   cp .env.local.example .env.local
   ```
   Open `.env.local` and set:
   - `THINGSPEAK_CHANNEL_ID` — found in your channel URL
   - `THINGSPEAK_READ_API_KEY` — found in channel → API Keys tab

3. Run the dev server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

See the step-by-step guide in your chat for full deployment instructions.

Quick version:
1. Push this repo to GitHub
2. Import on vercel.com
3. Add `THINGSPEAK_CHANNEL_ID` and `THINGSPEAK_READ_API_KEY` as environment variables
4. Deploy!
