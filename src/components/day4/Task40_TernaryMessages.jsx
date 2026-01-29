import React, { useState } from "react";

const Task40_TernaryMessages = () => {
  const [age, setAge] = useState("");

  return (
    <div>
      <input
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      {age && <p>{age >= 18 ? "You are an adult" : "You are a minor"}</p>}
    </div>
  );
};

export default Task40_TernaryMessages;
