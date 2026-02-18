import React, { useState } from "react";

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const appkey = "3c341c9831075a04963d1601170d6c0a"; // 🔁 Replace with your API key

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${appkey}&units=metric`
      );

      const data = await response.json();

      if (data.cod === 404) {
        setError("City not found");
      } else if (data.cod === 401) {
        setError("Invalid API key");
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h2>🌤 Weather App</h2>

      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
        style={{ padding: "8px", marginRight: "10px" }}
      />

      <button onClick={getWeather} style={{ padding: "8px" }}>
        Show Report
      </button>

      {loading && <p>Loading...</p>}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && weather.main && (
        <div style={{ marginTop: "20px" }}>
          <h3>
            Weather Report for {weather.name}, {weather.sys.country}
          </h3>
          <p><strong>Description:</strong> {weather.weather[0].description}</p>
          <p><strong>Temperature:</strong> {weather.main.temp} °C</p>
          <p><strong>Feels Like:</strong> {weather.main.feels_like} °C</p>
          <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
          <p><strong>Pressure:</strong> {weather.main.pressure} hPa</p>
          <p><strong>Wind Speed:</strong> {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
}
