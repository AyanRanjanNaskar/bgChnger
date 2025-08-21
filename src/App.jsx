import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <>
      <div
        className="w-screen h-screen duration-400 "
        style={{ backgroundColor: color }}
      >
        hi
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
          <div className="flex flex-wrap gap-3 shadow-lg bg-white px-3 py-2 rounded-full">
            <button
              className="outline-none px-2 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Teal" }} 
              onClick={() => setColor("Teal")}>
              Teal
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "skyblue" }} 
              onClick={() => setColor("skyblue")}>
              Sky Blue
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Olive" }}
              onClick={() => setColor("Olive")}>
              Olive
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Green" }}
              onClick={() => setColor("Green")}>
              Green
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Blue" }}
              onClick={() => setColor("Blue")}>
              Blue
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Lavender" }}
              onClick={() => setColor("Lavender")}>
              Lavender
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Crimson" }}
              onClick={() => setColor("Crimson")}>
              Crimson
            </button>   
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Orange" }}
              onClick={() => setColor("Orange")}>
              Orange
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Pink" }}
              onClick={() => setColor("Pink")}>
              Pink
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ backgroundColor: "Coral" }}
              onClick={() => setColor("Coral")}>
              Coral
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
