import React, { useState } from "react";

export default function Task25_ShowHideImage() {
  const [show, setShow] = useState(true);

  return (
    <div>
      <h2>Task 25: Show or Hide Image Using Button</h2>
      <button onClick={() => setShow(!show)}>Show / Hide Image</button>
      {show && <img src="https://via.placeholder.com/150" alt="Sample" />}
    </div>
  );
}
