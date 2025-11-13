import { useEffect, useState } from "react";

function AdvancedCounter() {
  const [count, setCount] = useState(0);
  const [history, setHistory] = useState([0]);
  const [step, setStep] = useState(1);

useEffect(() => {
    const savedCount = localStorage.getItem("count");
    const savedHistory = localStorage.getItem("history");

    if (savedCount) {
      const num = parseInt(savedCount);
      setCount(num);
    }

    if (savedHistory) {
      try {
        const parsedHistory = JSON.parse(savedHistory);
        if (Array.isArray(parsedHistory)) {
          setHistory(parsedHistory);
        }
      } catch {
        setHistory([0]);
      }
    }
  }, []);

  // Save count whenever it changes
  useEffect(() => {
    localStorage.setItem("count", count.toString());
    setHistory((prev) => [...prev, count]);
  }, [count]);

  // Save history whenever it changes
  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  // Handle arrow key presses
  useEffect(() => {
    function handleKeyPress(event: KeyboardEvent) {
      if (event.key === "ArrowUp") setCount((prev) => prev + step);
      if (event.key === "ArrowDown") setCount((prev) => prev - step);
    }

    document.addEventListener("keydown", handleKeyPress);
    return () => document.removeEventListener("keydown", handleKeyPress);
  }, [step]);

  return (
    <div>
      <h1>Advance Counter</h1>

      <div>
        <p>Current Count: {count}</p>
        <button onClick={() => setCount(count + step)}>Increase</button>
        <button onClick={() => setCount(count - step)}>Decrease</button>
        <button
          onClick={() => {
            setCount(0);
            setHistory([0]);
            localStorage.removeItem("count");
            localStorage.removeItem("history");
          }}
        >
          Reset
        </button>
      </div>

      <div>
        Steps:
        <input
          type="number"
          min={1}
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        />
      </div>

      <div>
        <h3>Count History:</h3>
        <hr />
        {history.length === 0 ? (
          <p>No history yet</p>
        ) : (
          <ul>
            {history.map((value, index) => (
              <li key={index}>{value}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default AdvancedCounter;