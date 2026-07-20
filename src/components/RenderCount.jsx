import { useEffect, useRef, useState } from "react";

function RenderCount() {
  let [name, setName] = useState("Noam");
  let counter = useRef(1);

  useEffect(() => {
    counter.current = counter.current + 1;
    console.log("Renderd");
  });

  return (
    <>
      <p>App rendered {counter.current} times</p>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </>
  );
}

export default RenderCount;
