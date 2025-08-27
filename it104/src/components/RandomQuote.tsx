import React, { useState } from "react";

const quotes = [
  "Học, học nữa, học mãi.",
  "Thất bại là mẹ thành công.",
  "Không gì là không thể.",
  "Kiến tha lâu đầy tổ.",
  "Muốn đi nhanh hãy đi một mình, muốn đi xa hãy đi cùng nhau."
];

const RandomQuote: React.FC = () => {
  const [quote, setQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div style={{
      border: "2px solid #000",
      padding: "20px",
      maxWidth: "400px",
      margin: "20px auto",
      borderRadius: "10px",
      textAlign: "center",
      fontFamily: "Arial, sans-serif"
    }}>
      <h3 style={{ color: "purple" }}>💡 Câu nói truyền cảm hứng hôm nay:</h3>
      <p style={{ fontStyle: "italic", fontSize: "18px", margin: "15px 0" }}>
        "{quote}"
      </p>
      <button
        onClick={getRandomQuote}
        style={{
          padding: "10px 20px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#007bff",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        Lấy câu nói mới
      </button>
    </div>
  );
};

export default RandomQuote;
