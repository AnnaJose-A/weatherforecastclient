import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [weather, setWeather] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://weatherforecastdemo20260611205902-e3ataqdkcuazc8c2.centralindia-01.azurewebsites.net/weatherforecast")
      .then((response) => response.json())
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>🌤 Weather Forecast</h1>

      {loading ? (
        <p>Loading weather data...</p>
      ) : (
        <div className="weather-grid">
          {weather.map((item, index) => (
            <div className="weather-card" key={index}>
              <h3>{item.summary}</h3>
              <p><strong>Date:</strong> {item.date}</p>
              <p><strong>Temp:</strong> {item.temperatureC}°C</p>
              <p><strong>Temp:</strong> {item.temperatureF}°F</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;