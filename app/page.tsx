"use client";

import { useState } from "react";

export default function KeyboardUI() {
  const [caps, setCaps] = useState(false);

  const handleKey = (key: string) => {
    if (key === "caps") {
      setCaps(!caps);
    } else {
      alert(`Kamu menekan: ${caps ? key.toUpperCase() : key}`);
    }
  };

  return (
    <div className="keyboard">
      {/* Row 1 */}
      <div className="row">
        {"1234567890".split("").map((n) => (
          <button key={n} onClick={() => handleKey(n)}>
            {n}
          </button>
        ))}
        <button onClick={() => handleKey("back")}>⌫</button>
      </div>

      {/* Row 2 */}
      <div className="row">
        {"qwertyuiop".split("").map((ch) => (
          <button key={ch} onClick={() => handleKey(ch)}>
            {caps ? ch.toUpperCase() : ch}
          </button>
        ))}
      </div>

      {/* Row 3 */}
      <div className="row">
        {"asdfghjkl".split("").map((ch) => (
          <button key={ch} onClick={() => handleKey(ch)}>
            {caps ? ch.toUpperCase() : ch}
          </button>
        ))}
      </div>

      {/* Row 4 */}
      <div className="row">
        <button onClick={() => handleKey("caps")}>
          {caps ? "Caps On" : "Caps Off"}
        </button>
        {"zxcvbnm".split("").map((ch) => (
          <button key={ch} onClick={() => handleKey(ch)}>
            {caps ? ch.toUpperCase() : ch}
          </button>
        ))}
        <button onClick={() => handleKey("enter")}>⏎</button>
      </div>

      {/* Spacebar */}
      <div className="row">
        <button className="space" onClick={() => handleKey(" ")}>
          Space
        </button>
      </div>

      <style jsx>{`
        .keyboard {
          display: flex;
          flex-direction: column;
          gap: 10px;
          padding: 20px;
          background: #1e1e1e;
          border-radius: 12px;
          max-width: 800px;
          margin: 20px auto;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        }
        .row {
          display: flex;
          justify-content: center;
          gap: 6px;
        }
        button {
          padding: 14px 18px;
          border: none;
          border-radius: 8px;
          background: #333;
          color: white;
          font-size: 18px;
          cursor: pointer;
          transition: 0.2s;
        }
        button:hover {
          background: #555;
        }
        .space {
          flex: 1;
          max-width: 400px;
        }
      `}</style>
    </div>
  );
}
