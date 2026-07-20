import { useRef } from "react";

function Color() {
  let divRef = useRef(null);
  let handleColor = () => {
    divRef.current.style.backgroundColor = "red";
    divRef.current.style.color = "white";
  };
  return (
    <>
      <div ref={divRef} onClick={handleColor}>
        Bla bla bla...
      </div>
    </>
  );
}

export default Color;
