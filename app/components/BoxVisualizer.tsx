"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function BoxVisualizer() {
  const [isRotating, setIsRotating] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] bg-slate-950 p-8">
      <h2 className="text-2xl font-bold text-white mb-8">Animated 3D Box</h2>
      
      <div className="relative w-48 h-48 [perspective:1000px]">
        <motion.div
          className="w-full h-full bg-blue-500/20 border-2 border-blue-400 rounded-xl flex items-center justify-center backdrop-blur-sm shadow-[0_0_50px_-12px_rgba(59,130,246,0.5)]"
          animate={{
            rotateY: isRotating ? 360 : 0,
            rotateX: isRotating ? 20 : 0,
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="text-blue-200 font-mono font-bold tracking-widest">NORTEX</span>
        </motion.div>
      </div>

      <button
        onClick={() => setIsRotating(!isRotating)}
        className="mt-12 px-6 py-2 bg-slate-800 hover:bg-slate-700 rounded-full text-sm transition-all border border-slate-700"
      >
        {isRotating ? "Pause" : "Resume"}
      </button>
    </div>
  );
}
