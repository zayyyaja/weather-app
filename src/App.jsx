import { useState, useEffect } from "react";
import { useFetch } from "./hooks/useFetch";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useToggle } from "./hooks/useToggle";
import WeatherCard from "./components/WeatherCard";
import LocationModal from "./components/LocationModal";
import feather from "feather-icons";
import "./App.css";

const API_KEY = "265020e6e0d1933b6fd8443d7b4533f0";

export default function App() {
  const [city, setCity] = useLocalStorage("lastCity", "Jakarta");
  const [isFahrenheit, toggleUnit] = useToggle(false);
  const [showModal, setShowModal] = useState(false);

  const { data, loading, error } = useFetch(
    city
      ? `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      : null
  );

  useEffect(() => {
    feather.replace();
  }, [data]);

  const convertTemp = (tempC) => {
    return isFahrenheit ? (tempC * 9) / 5 + 32 : tempC;
  };

  return (
    <div>
      {/* Toggle Button */}
      <button onClick={toggleUnit} className="toggle-button">
        Ubah ke {isFahrenheit ? "°C" : "°F"}
      </button>

      {/* Error & Loading */}
      {loading && <p style={{ color: "white" }}>Loading...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      {/* Weather Card */}
      {data && (
        <WeatherCard
          data={data}
          isFahrenheit={isFahrenheit}
          convertTemp={convertTemp}
          onChangeLocation={() => setShowModal(true)}
        />
      )}

      {/* Modal Popup */}
      {showModal && (
        <LocationModal
          onClose={() => setShowModal(false)}
          onSearch={(newCity) => setCity(newCity)}
        />
      )}
    </div>
  );
}
