import { Routes, Route } from "react-router-dom";
import StudentList from "./StudentList";
import StudentDetail from "./StudentDetail";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<StudentList />} />
      <Route path="/student/:id" element={<StudentDetail />} />
    </Routes>
  );
}

