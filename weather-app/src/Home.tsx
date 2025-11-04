import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Chào mừng đến với Ứng dụng Thời tiết</h1>
      <p>Bấm vào nút bên dưới để xem thời tiết theo thành phố</p>
      <Link
        to="/form"
        style={{
          display: "inline-block",
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          textDecoration: "none",
          borderRadius: "5px",
          marginTop: "20px",
        }}
      >
        Nhập tên thành phố
      </Link>
    </div>
  );
}
