import { useReducer } from "react";

const initialValue = 0;

const reducer = (state, action) => {
  switch (action) {
    case "inc":
      return state + 1;
    case "dec":
      return state - 1;
    case "reset":
      return initialValue;
    default:
      return initialValue;
  }
};

function Red() {
  const [counter, changeCounter] = useReducer(reducer, initialValue);
  return (
    <>
      <p>Counter is {counter}</p>
      <button onClick={() => changeCounter("inc")}>Inc</button>
      <button onClick={() => changeCounter("dec")}>Dec</button>
      <button onClick={() => changeCounter("reset")}>Res</button>
    </>
  );
}

export default Red;
