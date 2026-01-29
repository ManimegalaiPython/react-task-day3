import React from "react";

const Task25_ReusableButton = ({ children, onClick }) => {
  return <button onClick={onClick}>{children}</button>;
};

export default Task25_ReusableButton;
