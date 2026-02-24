import { useState } from "react";
import "./App.css"

export default function App() {
  const [site, setSite] = useState("");
  const [inputValue, setInputValue] = useState("");


  function selectSite() {
    setSite(inputValue);
  }

  return(
    <>
      <input
        id="input-link"
        placeholder="Insira o link de um site (inclua http e www)"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button id="button-link" onClick={selectSite}> Escolher</button>
      <br></br>
      <iframe id="iframe-site" src={site}></iframe>
    </>
  )
}