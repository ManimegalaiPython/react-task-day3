import React, { useState } from "react";

const Task36_CheckboxStatus = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => setChecked(e.target.checked)}
      />
      <p>Checkbox is {checked ? "Checked" : "Unchecked"}</p>
    </div>
  );
};

export default Task36_CheckboxStatus;
