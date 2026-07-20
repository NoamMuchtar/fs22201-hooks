import logo from "./logo.svg";
import "./App.css";
import Focus from "./components/Focus";
import Color from "./components/Color";
import RenderCount from "./components/RenderCount";
import { createContext, useState } from "react";
import A from "./components/A";
import Red from "./components/Red";
import Transition from "./components/Transition";

const themes = {
  light: {
    color: "#222",
    background: "#fff",
  },
  dark: {
    color: "#fff",
    background: "#222",
  },
};

export const SiteTheme = createContext(themes.light);

function App() {
  let [darkMode, setDarkMod] = useState(false);
  return (
    <div className="App">
      <div className="form-check form-switch">
        <input
          className="form-check-input"
          type="checkbox"
          role="switch"
          id="flexSwitchCheckDefault"
          onChange={() => setDarkMod(!darkMode)}
        />
        <label className="form-check-label" htmlFor="flexSwitchCheckDefault">
          Dark mode
        </label>
      </div>

      <Focus />
      <Color />
      <RenderCount />

      <SiteTheme.Provider value={darkMode ? themes.dark : themes.light}>
        <A />
      </SiteTheme.Provider>

      <Red />

      <Transition />
    </div>
  );
}

export default App;
