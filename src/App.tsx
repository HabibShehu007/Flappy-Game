import React, { useEffect } from "react";
import { Bird } from "lucide-react";
import { useGameEngine } from "./logic/useGameLogic";

export default function App() {
  const {
    verticalPosition,
    horizontalOffset,
    gapTopPosition,
    isGameActive,
    hasLost,
    currentScore,
    triggerLift,
  } = useGameEngine();

  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) =>
      e.code === "Space" && triggerLift();
    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, [triggerLift]);

  return (
    <div
      className="h-screen bg-zinc-900 flex flex-col items-center justify-center font-mono select-none"
      onClick={triggerLift}
    >
      <div className="mb-6 text-center text-white">
        <p className="text-xs opacity-40 uppercase tracking-widest font-bold">
          Current Points
        </p>
        <h1 className="text-6xl font-black">{currentScore}</h1>
      </div>

      <div className="relative overflow-hidden bg-sky-500 w-[500px] h-[600px] border-8 border-zinc-800 shadow-2xl rounded-2xl">
        <div
          className="absolute bg-emerald-600 border-b-4 border-zinc-900"
          style={{
            left: horizontalOffset,
            top: 0,
            width: 60,
            height: gapTopPosition,
          }}
        />

        <div
          className="absolute bg-emerald-600 border-t-4 border-zinc-900"
          style={{
            left: horizontalOffset,
            top: gapTopPosition + 175,
            width: 60,
            bottom: 0,
          }}
        />

        <div
          className="absolute flex items-center justify-center bg-yellow-400 border-2 border-black rounded-lg"
          style={{ top: verticalPosition, left: 50, width: 38, height: 38 }}
        >
          <Bird size={24} color="black" />
        </div>

        {!isGameActive && (
          <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center text-white p-6 text-center">
            {hasLost ? (
              <>
                <h2 className="text-2xl font-bold mb-2 text-red-400 uppercase">
                  Game Over
                </h2>
                <p className="text-4xl font-black mb-6">
                  YOUR SCORE: {currentScore}
                </p>
                <p className="text-lg">DO YOU WANT TO RESTART?</p>
                <p className="text-[10px] mt-4 opacity-50 font-bold">
                  CLICK OR PRESS SPACE
                </p>
              </>
            ) : (
              <h1 className="text-5xl font-black italic tracking-tighter">
                TAP TO START
              </h1>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
