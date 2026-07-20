import { useContext } from "react";
import { SiteTheme } from "../App";

function B() {
  const theme = useContext(SiteTheme);
  return (
    <div style={theme}>
      <br />
      <button style={theme}>B Theme button</button>
    </div>
  );
}

export default B;
