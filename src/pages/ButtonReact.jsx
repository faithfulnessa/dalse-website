import React from "react";

function ButtonReact() {
  const handleClick = () => {
    alert("Button clicked!");
  };
  return (
    <div>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}

export default ButtonReact;
