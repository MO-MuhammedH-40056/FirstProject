import React from "react";

const MyButton = ({ label, selected, onClick }) => {
  return (
    <button 
        className={`my-button ${selected ? "selected" : ""}`} 
        onClick={() => onClick(label)}
        type="button"
        aria-pressed={selected}          // Accessibility: indicate toggle state

    >
        {label}
    </button>
  );
};
export default MyButton;