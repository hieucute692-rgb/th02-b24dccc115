import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
}

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    axios
      .get<Student[]>("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        setStudents(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p style={{ textAlign: "center" }}>Đang tải danh sách sinh viên...</p>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Danh sách sinh viên</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {students.map((student) => (
          <li key={student.id} style={{ margin: "10px 0" }}>
            <Link
              to={`/student/${student.id}`}
              style={{
                textDecoration: "none",
                color: "#007bff",
                fontSize: "18px",
              }}
            >
              {student.name} — {student.email}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
