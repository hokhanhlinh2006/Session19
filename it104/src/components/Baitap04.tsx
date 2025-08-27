import React, { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  // Kiểm tra lỗi real-time mỗi khi name hoặc email thay đổi
  useEffect(() => {
    const newErrors: { name?: string; email?: string } = {};

    if (!name.trim()) {
      newErrors.name = "⚠️ Trường này là bắt buộc";
    }

    if (!email.trim()) {
      newErrors.email = "⚠️ Trường này là bắt buộc";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        newErrors.email = "⚠️ Email không hợp lệ";
      }
    }

    setErrors(newErrors);
  }, [name, email]);

  // Hàm submit form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0) {
      alert("Gửi thành công!");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          border: "1px solid black",
          padding: "20px",
          borderRadius: "8px",
          width: "300px",
        }}
      >
        <h3>📄 Đăng ký thông tin</h3>

        {/* Input Họ tên */}
        <div style={{ marginBottom: "15px" }}>
          <label>Họ tên</label>
          <input
            type="text"
            value={name}
            placeholder="Nhập họ tên..."
            onChange={(e) => setName(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "8px",
              marginTop: "5px",
            }}
          />
          {errors.name && (
            <p style={{ color: "red", fontSize: "14px" }}>{errors.name}</p>
          )}
        </div>

        {/* Input Email */}
        <div style={{ marginBottom: "15px" }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            placeholder="example@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "8px",
              marginTop: "5px",
            }}
          />
          {errors.email && (
            <p style={{ color: "red", fontSize: "14px" }}>{errors.email}</p>
          )}
        </div>

        {/* Nút Gửi */}
        <button
          type="submit"
          disabled={Object.keys(errors).length > 0}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Gửi
        </button>
      </form>
    </div>
  );
}

export default App;
