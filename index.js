const express = require('express');
const app = express();

// Ho Chi Minh City coordinates
const HCM_LAT = 10.8231;
const HCM_LON = 106.6297;
const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';

app.get('/', (req, res) => {
  res.send('Hello SigNoz!');
});

app.get('/weather/hcm', async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const params = new URLSearchParams({
      latitude: HCM_LAT,
      longitude: HCM_LON,
      current: 'temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m,precipitation',
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum',
      timezone: 'Asia/Ho_Chi_Minh',
      start_date: today,
      end_date: today,
    });
    const response = await fetch(`${OPEN_METEO_URL}?${params}`);
    if (!response.ok) {
      throw new Error(`Weather API error: ${response.status}`);
    }
    const data = await response.json();
    const current = data.current;
    const daily = data.daily;
    res.json({
      city: 'Ho Chi Minh City',
      date: today,
      current: {
        temperature_c: current.temperature_2m,
        weather_code: current.weather_code,
        humidity_percent: current.relative_humidity_2m,
        wind_speed_kmh: current.wind_speed_10m,
        precipitation_mm: current.precipitation,
      },
      today: daily ? {
        temp_max_c: daily.temperature_2m_max?.[0],
        temp_min_c: daily.temperature_2m_min?.[0],
        precipitation_mm: daily.precipitation_sum?.[0],
      } : null,
    });
  } catch (err) {
    console.error('Weather fetch error:', err);
    res.status(502).json({ error: 'Failed to fetch weather', message: err.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
