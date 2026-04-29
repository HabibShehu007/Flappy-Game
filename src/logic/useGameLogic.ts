import { useState, useEffect, useCallback } from "react";

export const useGameEngine = () => {
  const [verticalPosition, setVerticalPosition] = useState(250);
  const [horizontalOffset, setHorizontalOffset] = useState(500);
  const [gapTopPosition, setGapTopPosition] = useState(200);
  const [isGameActive, setIsGameActive] = useState(false);
  const [hasLost, setHasLost] = useState(false);
  const [currentScore, setCurrentScore] = useState(0);

  const resetGame = useCallback(() => {
    setIsGameActive(false);
    setHasLost(true);
    setVerticalPosition(250);
    setHorizontalOffset(500);
  }, []);

  const triggerLift = useCallback(() => {
    if (hasLost || !isGameActive) {
      setCurrentScore(0);
      setHasLost(false);
      setIsGameActive(true);
    }
    setVerticalPosition((pos) => pos - 70);
  }, [isGameActive, hasLost]);

  useEffect(() => {
    if (!isGameActive) return;

    const interval = setInterval(() => {
      setVerticalPosition((pos) => {
        if (pos >= 560) {
          resetGame();
          return 250;
        }
        return pos + 4;
      });

      setHorizontalOffset((offset) => {
        if (offset > 45 && offset < 50) {
          setCurrentScore((s) => s + 2);
        }
        if (offset <= -60) {
          setGapTopPosition(Math.floor(Math.random() * 200) + 100);
          return 500;
        }
        return offset - 4.5;
      });
    }, 24);

    return () => clearInterval(interval);
  }, [isGameActive, resetGame]);

  useEffect(() => {
    if (!isGameActive) return;
    const isInsidePipe =
      horizontalOffset < 50 + 38 && horizontalOffset + 60 > 50;
    if (isInsidePipe) {
      const hitTop = verticalPosition < gapTopPosition;
      const hitBottom = verticalPosition + 38 > gapTopPosition + 175;
      if (hitTop || hitBottom) resetGame();
    }
  }, [
    verticalPosition,
    horizontalOffset,
    gapTopPosition,
    isGameActive,
    resetGame,
  ]);

  return {
    verticalPosition,
    horizontalOffset,
    gapTopPosition,
    isGameActive,
    hasLost,
    currentScore,
    triggerLift,
  };
};
