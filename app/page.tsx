"use client";

import TicTacToe from "./components/TicTacToe";
import BoxVisualizer from "./components/BoxVisualizer";
import GlobeComponent from "./components/Globe";
import DataTable from "./components/DataTable";
import ThreeDCube from "./components/ThreeDCube";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-slate-950 text-slate-100">
      <div className="text-center mb-12">
        <h1 className="text-6xl font-extrabold mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Nortex Workshop
        </h1>
        <p className="text-xl text-slate-400 max-w-lg">
          Exploring interactive components and game logic.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-6xl mb-12">
        <ThreeDCube />
        <TicTacToe />
        <BoxVisualizer />
        <div className="md:col-span-2">
          <DataTable />
        </div>
        <div className="md:col-span-2">
          <GlobeComponent />
        </div>
      </div>
    </main>
  );
}
