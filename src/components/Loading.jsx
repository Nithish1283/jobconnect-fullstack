import React from "react";

function Loading({ type = "spinner" }) {
  if (type === "skeleton") {
    return (
      <div className="skeleton-container" style={{ width: "100%", padding: "20px" }}>
        <div className="skeleton-item" style={{
          height: "100px",
          backgroundColor: "#e2e8f0",
          borderRadius: "8px",
          marginBottom: "16px",
          animation: "pulse 1.5s infinite ease-in-out"
        }}></div>
        <div className="skeleton-item" style={{
          height: "100px",
          backgroundColor: "#e2e8f0",
          borderRadius: "8px",
          marginBottom: "16px",
          animation: "pulse 1.5s infinite ease-in-out"
        }}></div>
        <div className="skeleton-item" style={{
          height: "100px",
          backgroundColor: "#e2e8f0",
          borderRadius: "8px",
          animation: "pulse 1.5s infinite ease-in-out"
        }}></div>
      </div>
    );
  }

  return (
    <div className="flex-center" style={{ padding: "40px 0", flexDirection: "column", gap: "12px" }}>
      <div className="spinner" style={{
        width: "40px",
        height: "40px",
        border: "4px solid #e2e8f0",
        borderTop: "4px solid #4f46e5",
        borderRadius: "50%",
        animation: "spin 1s linear infinite"
      }}></div>
      <p style={{ color: "#64748b", fontSize: "0.9rem", fontWeight: 500 }}>Loading...</p>
      
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0% { opacity: 0.6; }
          50% { opacity: 1; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  );
}

export default Loading;
