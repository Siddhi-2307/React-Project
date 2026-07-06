import { useContext } from "react";
import { ThemeContext }  from "./theme";

export default function Home() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <div>
      <h1 style={{color:"blue"}}>Home Page</h1>

      <button onClick={toggleTheme}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
      <h1 style={{color:"red"}}>Start searching now....</h1>
    </div>
  );
}