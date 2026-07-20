import { useRef } from "react";

function Focus() {
  let inputRef = useRef(null);
  let handleClick = () => {
    inputRef.current.focus();
  };
  return (
    <>
      <h1>useRef - Focus</h1>

      <input type="text" ref={inputRef} />
      <button onClick={handleClick} style={{ backgroundColor: "lightblue" }}>
        Focus
      </button>
    </>
  );
}

export default Focus;
