
import React, { useState } from 'react';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);


  const apiKey = '4d2acb8f8d0462cae65987abffdb6413';

  const fetchWeather = async () => {
    if (!city) {
      setError('Please enter a city name.');
      setWeatherData(null);
      return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found. Please check the spelling.');
        } else {
          throw new Error('An error occurred while fetching the weather data.');
        }
      }
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      fetchWeather();
    }
  };

  return (
    <div className="container-fluid my-5">
      <img style={{ width: "100%", position: "absolute" }} src="https://i.pinimg.com/736x/b4/0e/fd/b40efdcf5f50db7c65b4927d084822bb.jpg" alt="" />
      <div className="mx-auto p-5" style={{ maxWidth: '500px' }}>
        <div className="card shadow-sm position-relative align-item-center mt-5 transparent">
          <div className="card-body display-none">
            <h1 className="card-title text-center mb-4">Weather App</h1>
            <div className="input-group mb-3">
              <input
                type="text"
                className="form-control"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter city name"
                aria-label="City name"
              />
              <button className="btn btn-success" onClick={fetchWeather} disabled={loading}>
                {loading ? 'Loading...' : 'Get Weather'}
              </button>
            </div>

            {loading && <div className="text-center"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>}
            {error && <div className="alert alert-danger mt-3">{error}</div>}

            {weatherData && (
              <div className="mt-4 text-center">
                <h2>{weatherData.name}, {weatherData.sys.country}</h2>
                <div className="d-flex align-items-center justify-content-center">
                  <img src={`http://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`} alt={weatherData.weather[0].description} />
                  <p className="display-4 fw-bold mb-0">{Math.round(weatherData.main.temp)}°C</p>
                </div>
                <p className="lead text-capitalize">{weatherData.weather[0].description}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

  );
}


export default App;
