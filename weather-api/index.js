const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 4000;

app.use(express.json());

app.get('/', (req, res) => res.send('Welcome to the Weather API! Use /weather?latitude=lat&longitude=long to get weather data.'));

app.get('/weather', async (req, res) => {
  const { latitude, longitude } = req.query;
  if (!latitude || !longitude) return res.status(400).json({ message: 'Latitude and Longitude are required' });

  try {
    const response = await axios.get('https://api.open-meteo.com/v1/forecast', {
      params: { latitude, longitude, current_weather: true }
    });
    const weather = response.data.current_weather;
    res.json({
      temperature: weather.temperature,
      description: weather.weathercode,
      windSpeed: weather.windspeed
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching weather data' });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
