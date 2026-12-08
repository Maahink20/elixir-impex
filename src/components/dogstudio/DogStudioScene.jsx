import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import DogModel from "./DogModel";

export function DogStudioScene({
  className = "w-full h-full min-h-[500px]",
  interactiveControls = true,
}) {
  const [activeMatcap, setActiveMatcap] = useState(2);

  const matcapOptions = [
    { id: 2, label: "Obsidian Chrome" },
    { id: 8, label: "Cyber Azure" },
    { id: 9, label: "Rose Quartz" },
    { id: 10, label: "Acid Mint" },
    { id: 12, label: "Sunset Gold" },
    { id: 19, label: "Deep Crimson" },
  ];

  return (
    <div className={`relative ${className}`}>
      <Canvas
        className="w-full h-full"
        style={{ pointerEvents: "none" }}
      >
        <Suspense fallback={null}>
          <DogModel activeMatcapIndex={activeMatcap} />
        </Suspense>
      </Canvas>

      {interactiveControls && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-wrap gap-2 justify-center max-w-lg px-4 pointer-events-auto">
          {matcapOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveMatcap(opt.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-mono tracking-wider transition ${
                activeMatcap === opt.id
                  ? "bg-white text-black shadow-lg font-bold"
                  : "bg-black/60 hover:bg-black/80 text-white/80 border border-white/10 backdrop-blur"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default DogStudioScene;
