import React from "react";

const HtmlOverlay = () => {
  return (
    <div
      style={{
        width: "100vw",
        fontFamily: "system-ui, -apple-system, sans-serif",
        textAlign: "center",
        pointerEvents: "none",
      }}
    >
      <h1
        style={{
          position: "absolute",
          top: "45vh",
          left: "50vw",
          transform: "translateX(-50%)",
          color: "#ffffff",
          fontSize: "clamp(2rem, 5vw, 4.5rem)",
          fontWeight: 800,
          margin: 0,
          whiteSpace: "nowrap",
          textShadow: "0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        R3F Scroll Project
      </h1>

      <h2
        style={{
          position: "absolute",
          top: "125vh",
          left: "50vw",
          transform: "translateX(-50%)",
          color: "#f4b677",
          fontSize: "clamp(1.75rem, 4vw, 3.5rem)",
          fontWeight: 700,
          margin: 0,
          textShadow: "0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        Immersive 3D Experience
      </h2>

      <h2
        style={{
          position: "absolute",
          top: "220vh",
          left: "50vw",
          transform: "translateX(-50%)",
          color: "#c084fc",
          fontSize: "clamp(1.75rem, 4vw, 3.5rem)",
          fontWeight: 700,
          margin: 0,
          whiteSpace: "nowrap",
          textShadow: "0 4px 20px rgba(0,0,0,0.5)",
        }}
      >
        Scroll to Explore
      </h2>
    </div>
  );
};

export default HtmlOverlay;
