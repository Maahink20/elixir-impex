import { Html } from "@react-three/drei";
import React from "react";

const Overlay = () => {
  return (
    <Html
      style={{
        background: "rgba(15, 23, 42, 0.75)",
        backdropFilter: "blur(12px)",
        borderRadius: "16px",
        padding: "24px",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        fontFamily: "system-ui, -apple-system, sans-serif",
        width: "min(340px, 80vw)",
        top: "320vh",
        right: "-40vw",
        color: "#ffffff",
      }}
    >
      <h3 style={{ fontSize: "1.25rem", fontWeight: 700, margin: "0 0 8px 0" }}>
        Scroll R3F Architecture
      </h3>
      <p style={{ fontSize: "0.875rem", color: "#cbd5e1", margin: "0 0 12px 0" }}>
        Based on Nadja Probst's interactive 3D scroll stack.
      </p>
      <ul style={{ fontSize: "0.85rem", paddingLeft: "1.2rem", margin: 0, lineHeight: 1.6 }}>
        <li>React Three Fiber & Drei</li>
        <li>GSAP Scroll Sync</li>
        <li>Dynamic Camera Lerp</li>
        <li>Visibility Culling via useIntersect</li>
      </ul>
    </Html>
  );
};

export default Overlay;
