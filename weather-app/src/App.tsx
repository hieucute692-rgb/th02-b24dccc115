import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import WeatherForm from "./WeatherForm";
import WeatherResult from "./WeatherResult";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/form" element={<WeatherForm />} />
      <Route path="/result/:city" element={<WeatherResult />} />
    </Routes>
  );
}





