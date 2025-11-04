import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

interface WeatherCondition {
  temp_C: string;
  weatherDesc: { value: string }[];
}

export default function WeatherResult() {
  const { city } = useParams<{ city?: string }>();
  const [weather, setWeather] = useState<WeatherCondition | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!city) return;
    setWeather(null);
    setError("");
    axios
      .get(`https://wttr.in/${encodeURIComponent(city)}?format=j1`)
      .then((res) => {
        if (res.data && res.data.current_condition && res.data.current_condition[0]) {
          setWeather(res.data.current_condition[0]);
        } else {
          setError("Dữ liệu trả về không đúng định dạng.");
        }
      })
      .catch(() => {
        setError("Không lấy được dữ liệu thời tiết.");
      });
  }, [city]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Thời tiết tại {city}</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {weather ? (
        <div>
          <p>Nhiệt độ: {weather.temp_C}°C</p>
          <p>Tình trạng: {weather.weatherDesc[0].value}</p>
        </div>
      ) : (
        !error && <p>Đang tải dữ liệu...</p>
      )}
      <Link to="/" style={{ display: "block", marginTop: "20px" }}>
        Quay lại
      </Link>
    </div>
  );
}

