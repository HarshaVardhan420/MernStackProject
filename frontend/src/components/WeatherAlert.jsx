import React, { useEffect, useState } from 'react';
import axios from 'axios';

const BAD_WEATHER = ['rain', 'thunder', 'storm', 'drizzle', 'snow'];

function isBadWeather(description) {
  return BAD_WEATHER.some(word => description.toLowerCase().includes(word));
}

export default function WeatherAlert() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState('Assam');

  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line
  }, []);

  const fetchWeather = (cityName) => {
    const apiKey = 'aca442be3a68b0e87437a8811d96c242';
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${apiKey}&units=metric`
      )
      .then(res => {
        const tomorrow = res.data.list[8];
        setWeather(tomorrow);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Optionally, send the city to your backend at /api/weather
    try {
      await axios.post('/api/weather', { city }); } catch (err) {
      // handle error if needed
    }
    fetchWeather(city);
  };

  if (loading) return <p>Loading weather...</p>;
  if (!weather) return <p>Could not fetch weather.</p>;

  const description = weather.weather[0].description;
  const bad = isBadWeather(description);

return (
    <div className="weather-container flex flex-col items-center justify-center min-h-[60vh] bg-gradient-to-br from-green-100 via-green-200 to-green-400 rounded-xl shadow-xl p-8 border-4 border-green-500">
        <h2 className="weather-title text-3xl md:text-4xl font-extrabold text-green-800 mb-6 drop-shadow-lg tracking-wide uppercase">
            Tomorrow's Weather
        </h2>
        <form onSubmit={handleSubmit} className="flex items-center gap-3 mb-6 w-full max-w-md">
            <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                placeholder="Enter city"
                className="flex-1 px-4 py-2 rounded-lg border-2 border-green-400 focus:border-green-600 focus:ring-2 focus:ring-green-300 outline-none text-lg transition"
            />
            <button
                type="submit"
                className="bg-gradient-to-r from-green-500 to-green-700 text-white font-bold px-6 py-2 rounded-lg shadow-lg hover:scale-105 hover:from-green-700 hover:to-green-500 transition-all duration-200"
            >
                Check
            </button>
        </form>
        <p className="weather-info text-2xl font-semibold text-green-900 mb-4 drop-shadow">
            {description} | <span className="font-bold text-green-700">{weather.main.temp}°C</span>
        </p>
        {bad && (
            <div className="weather-alert flex items-center gap-2 bg-green-700 text-white font-extrabold text-xl px-6 py-4 rounded-lg shadow-xl border-4 border-green-300">
                <span className="text-3xl">⚠️</span>
                <span>Alert: Bad weather expected!</span>
            </div>
        )}
    </div>
);
}