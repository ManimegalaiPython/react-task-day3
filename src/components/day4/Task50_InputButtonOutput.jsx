import React, { useState } from "react";

const Task50_InputButtonOutput = () => {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type something"
      />
      <button onClick={() => setOutput(input)}>Submit</button>
      {output && <p>Output: {output}</p>}
    </div>
  );
};

export default Task50_InputButtonOutput;
