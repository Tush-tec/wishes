import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import BirthdayPage from "./Component/BirthdayPage";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BirthdayPage herName="[Her Name]" yourName="[Your Name]" />
    </>
  );
}

export default App;
