import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Main from "./components/Main";
import LineComponent from "./components/LineComponent";

function App() {
  const [savedPasswords, setSavedPasswords] = useState([]);
 
  return (
    <>
      <Navbar savedPasswords={savedPasswords}/>
      <LineComponent rotateValue="rotate-180" />
      <div className="flex">
        <Sidebar savedPasswords={savedPasswords} />
        <LineComponent rotateValue="rotate-90" />
        <Main
          savedPasswords={savedPasswords}
          setSavedPasswords={setSavedPasswords}
        />
      </div>
    </>
  );
}

export default App;
