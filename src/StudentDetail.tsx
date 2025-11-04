import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
  address: {
    city: string;
  };
}

export default function StudentDetail() {
  const { id } = useParams();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    axios
      .get<Student>(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        setStudent(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <p style={{ textAlign: "center" }}>Đang tải dữ liệu...</p>;
  if (!student) return <p style={{ textAlign: "center" }}>Không tìm thấy sinh viên.</p>;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Chi tiết sinh viên</h2>
      <p><b>Họ tên:</b> {student.name}</p>
      <p><b>Email:</b> {student.email}</p>
      <p><b>Điện thoại:</b> {student.phone}</p>
      <p><b>Website:</b> {student.website}</p>
      <p><b>Công ty:</b> {student.company.name}</p>
      <p><b>Thành phố:</b> {student.address.city}</p>

      <Link to="/" style={{ color: "#007bff", textDecoration: "none" }}>
        ⬅ Quay lại danh sách
      </Link>
    </div>
  );
}
