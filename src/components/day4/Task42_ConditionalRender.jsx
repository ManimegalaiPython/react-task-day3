import React, { useState } from "react";

const Task42_ConditionalRender = () => {
  const [show, setShow] = useState(true);

  return (
    <div>
      <button onClick={() => setShow(!show)}>Toggle Component</button>
      {show && <p>This is conditionally rendered!</p>}
    </div>
  );
};

export default Task42_ConditionalRender;
