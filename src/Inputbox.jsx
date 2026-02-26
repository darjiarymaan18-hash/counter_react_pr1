 import React, { useState } from "react";

function InputBox() {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value);
  };

  return (
    <div>
      <h2>Input text</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />
      <p>Your Name: {name}</p>
    </div>
  );
}

export default InputBox;