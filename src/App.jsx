import React from "react";
import "./App.css";
import Counter from "./Counter";
import InputBox from "./Inputbox";

function App() {
  return (
    <div className="container">
      <h1>React Components Example</h1>
      <Counter />
      <hr />
      <InputBox />
    </div>
  );
}

export default App;