import { useContext } from "react";
import { ThemeContext } from "./theme";

export default function Contact() {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div>
      <h1>Contact Page</h1>
      <p>Current Theme: {darkMode ? "Dark" : "Light"}</p>
      <h2>Contact Now at......</h2>
      <h2>9555892063</h2>
    </div>
  );
}