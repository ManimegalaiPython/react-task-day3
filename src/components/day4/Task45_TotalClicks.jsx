import React, { useState } from "react";

const Task45_TotalClicks = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
      <p>Total Clicks: {count}</p>
    </div>
  );
};

export default Task45_TotalClicks;
