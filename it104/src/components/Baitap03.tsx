import React, { useRef, useState, useEffect } from "react";

function RenderCounter() {
  const [value, setValue] = useState("");   // lưu giá trị input
  const renderCount = useRef(0);            // biến đếm số lần render

  // Mỗi lần component render lại => tăng renderCount
  useEffect(() => {
    renderCount.current += 1;
  });

  return (
    <div style={{ padding: "20px", border: "1px solid gray", borderRadius: "8px", width: "350px" }}>
      <h2>📊 Component Render Counter</h2>
      <div>
        <label>
          Input:{" "}
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            style={{ padding: "5px", width: "200px" }}
          />
        </label>
      </div>
      <p>Component đã render: <b>{renderCount.current}</b> lần</p>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <RenderCounter />
    </div>
  );
}

export default App;
