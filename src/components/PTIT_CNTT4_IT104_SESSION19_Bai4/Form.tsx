import React, { useState } from "react";

const RegistrationForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "" });

  const validateName = (value) => {
    return value.trim() === "" ? "Trường này là bắt buộc" : "";
  };

  const validateEmail = (value) => {
    if (value.trim() === "") return "Trường này là bắt buộc";
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(value) ? "" : "Email không hợp lệ";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nameError = validateName(name);
    const emailError = validateEmail(email);
    setErrors({ name: nameError, email: emailError });

    if (!nameError && !emailError) {
      alert("Gửi thành công!");
    }
  };

  const isFormValid = !validateName(name) && !validateEmail(email);

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: "300px",
        margin: "auto",
        padding: "20px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center" }}>Đăng ký thông tin</h2>

      {/* Họ tên */}
      <div style={{ marginBottom: "15px" }}>
        <label>Họ tên</label>
        <input
          type="text"
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && (
          <p style={{ color: "red", fontSize: "12px" }}>⚠️ {errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div style={{ marginBottom: "15px" }}>
        <label>Email</label>
        <input
          type="email"
          style={{ width: "100%", padding: "8px", marginTop: "5px" }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && (
          <p style={{ color: "red", fontSize: "12px" }}>⚠️ {errors.email}</p>
        )}
      </div>

      {/* Nút Gửi */}
      <button
        type="submit"
        style={{
          width: "100%",
          padding: "10px",
          background: isFormValid ? "#007bff" : "#999",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: isFormValid ? "pointer" : "not-allowed",
        }}
        disabled={!isFormValid}
      >
        Gửi
      </button>
    </form>
  );
};

export default RegistrationForm;
