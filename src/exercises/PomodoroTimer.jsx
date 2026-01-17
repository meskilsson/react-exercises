import { useState, useEffect } from "react";

function PomodoroTimer() {
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("focus");

  const isFocus = mode === "focus";
  const isBreak = mode === "break";

  const focusStyle = {
    fontSize: "18px",
    fontWeight: "700",
    padding: "8px 12px",
    borderRadius: "8px",
    backgroundColor: "#e8f5e9",
    color: "#1b5e20",
    border: "1px solid #a5d6a7",
  };

  const breakStyle = {
    fontSize: "18px",
    fontWeight: "700",
    padding: "8px 12px",
    borderRadius: "8px",
    backgroundColor: "#e3f2fd",
    color: "#0d47a1",
    border: "1px solid #90caf9",
  };

  useEffect(() => {
    if (!isRunning) return;
    const intervalId = setInterval(() => {
      setTotalSeconds((prev) => {
        if (prev <= 1) {
          const nextMode = mode === "focus" ? "break" : "focus";
          setMode(nextMode);
          return nextMode === "focus" ? 15 : 10;
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning, mode]);

  const start = () => {
    if (totalSeconds === 0) {
      setTotalSeconds(mode === "focus" ? 15 : 10);
    }
    setIsRunning(true);
  };

  const stop = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    setTotalSeconds(0);
  };

  return (
    <>
      <div className="timer-cont">
        <p>Timer: {totalSeconds}</p>
        <p style={mode === "focus" ? focusStyle : breakStyle}>
          {mode === "focus" ? "Fokusläge" : "Pausläge"}
        </p>

        <button type="button" onClick={start}>
          Start
        </button>
        <button type="button" onClick={stop}>
          Stop
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
    </>
  );
}

export default PomodoroTimer;
