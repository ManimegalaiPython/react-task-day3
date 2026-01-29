import React, { useState } from "react";

const Task37_MessageOnCheck = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      {checked && <p>Checkbox is checked!</p>}
    </div>
  );
};

export default Task37_MessageOnCheck;
