import React, { useState } from "react";

const Task35_ToggleText = () => {
  const [text, setText] = useState("Hello");

  const toggleText = () => {
    setText(text === "Hello" ? "Goodbye" : "Hello");
  };

  return (
    <div>
      <h2>{text}</h2>
      <button onClick={toggleText}>Toggle Text</button>
    </div>
  );
};

export default Task35_ToggleText;
