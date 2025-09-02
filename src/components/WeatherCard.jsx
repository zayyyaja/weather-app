import React from "react";

export default function WeatherCard({ data, isFahrenheit, convertTemp, onChangeLocation }) {
  if (!data) return null;

  // Data hari ini
  const today = data.list[0];
  const todayDate = new Date(today.dt * 1000);
  const dateString = todayDate.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  // Forecast 3 hari ke depan
  const forecast = data.list.filter((_, i) => i % 8 === 0).slice(1, 4);

  return (
    <div className="container">
      {/* Kiri (weather-side) */}
      <div className="weather-side">
        <div className="weather-gradient"></div>
        <div className="date-container">
          <h2 className="date-dayname">{dateString.split(",")[0]}</h2>
          <span className="date-day">{dateString}</span>
          <i className="location-icon" data-feather="map-pin"></i>
          <span className="location">{data.city.name}, {data.city.country}</span>
        </div>

        <div className="weather-container">
          <i className="weather-icon" data-feather="sun"></i>
          <h1 className="weather-temp">
            {convertTemp(today.main.temp).toFixed(1)}°{isFahrenheit ? "F" : "C"}
          </h1>
          <h3 className="weather-desc">{today.weather[0].description}</h3>
        </div>
      </div>

      {/* Kanan (info-side) */}
      <div className="info-side">
        <div className="today-info-container">
          <div className="today-info">
            <div className="precipitation">
              <span className="title">PRECIPITATION</span>
              <span className="value">{today.pop * 100}%</span>
              <div className="clear"></div>
            </div>
            <div className="humidity">
              <span className="title">HUMIDITY</span>
              <span className="value">{today.main.humidity}%</span>
              <div className="clear"></div>
            </div>
            <div className="wind">
              <span className="title">WIND</span>
              <span className="value">{today.wind.speed} km/h</span>
              <div className="clear"></div>
            </div>
          </div>
        </div>

        <div className="week-container">
          <ul className="week-list">
            <li className="active">
              <i className="day-icon" data-feather="sun"></i>
              <span className="day-name">{dateString.split(",")[0].slice(0,3)}</span>
              <span className="day-temp">{convertTemp(today.main.temp).toFixed(0)}°</span>
            </li>

            {forecast.map((day, idx) => (
              <li key={idx}>
                <i className="day-icon" data-feather="cloud"></i>
                <span className="day-name">
                  {new Date(day.dt * 1000).toLocaleDateString("en-US", { weekday: "short" })}
                </span>
                <span className="day-temp">{convertTemp(day.main.temp).toFixed(0)}°</span>
              </li>
            ))}
            <div className="clear"></div>
          </ul>
        </div>

        <div className="location-container">
          <button className="location-button" onClick={onChangeLocation}>
            <i data-feather="map-pin"></i>
            <span>Change location</span>
          </button>
        </div>
      </div>
    </div>
  );
}
