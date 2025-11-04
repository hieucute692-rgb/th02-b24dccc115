import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function WeatherForm() {
  const [city, setCity] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (city.trim()) navigate(`/result/${city}`);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Ứng dụng thời tiết</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Nhập tên thành phố..."
          style={{ padding: "8px", width: "250px", marginRight: "10px" }}
        />
        <button type="submit">Xem thời tiết</button>
      </form>
    </div>
  );
}

