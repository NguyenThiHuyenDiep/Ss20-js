import React, { useState } from "react";

function CheckLength() {
  const [inputValue, setInputValue] = useState("");

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div style={{ maxWidth: "500px", margin: "30px auto", padding: "20px"}}>
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        placeholder="Nhập vào đây"
        value={inputValue}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", marginTop: "10px"}}
      />
      {inputValue.length > 5 && (
        <div style={{ marginTop: "15px", padding: "10px", backgroundColor: "#f8d7da", color: "#721c24"}}>
          Chuỗi nhập vào dài hơn 5 ký tự!
        </div>
      )}
    </div>
  );
}

export default CheckLength;