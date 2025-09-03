import React, { useState, useEffect } from "react";

function PageTitle() {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (title) {
      document.title = `Chào, ${title}!`;
    } 
  }, [title]);

  return (
    <div style={{ maxWidth: "600px", padding: "20px", background: "#f8f9fa"}}>
      <h2 style={{ textAlign: "center" }}>Chào mừng bạn đến với trang của chúng tôi!</h2>
      <input
        type="text"
        placeholder="Nhập tên của bạn"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ width: "100%", padding: "10px", margin: "20px 0", border: "1px solid #ccc" }}
      />
      <p style={{ textAlign: "center"}}>
        Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên.
      </p>
    </div>
  );
}

export default PageTitle;