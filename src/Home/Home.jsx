import React, { useEffect, useState } from "react";
import "./Home.css";
import keybrd from "../assets/keybrd.png";

function Home() {
  const [words, setWords] = useState([]);
  const [userInput, setUserInput] = useState("");
  const url = "https://random-word-api.herokuapp.com/word?number=15";

  useEffect(() => {
    const fetchWord = async () => {
      try {
        const res = await fetch(url);
        const data = await res.json();
        setWords(data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchWord();
  }, []);

  // Funzione di confronto parole/lettere
  function getLettersStatus(wordsList, userInputStr) {
    const inputWords = userInputStr.trim().split(" ");
    return wordsList.map((word, wIdx) => {
      const inputWord = inputWords[wIdx] || "";
      return word.split("").map((letter, lIdx) => {
        if (!inputWord[lIdx]) return "base"; // Non ancora scritta
        if (inputWord[lIdx] === letter) return "correct"; // Corretta
        return "wrong"; // Errata
      });
    });
  }

  // Array di array di stati, uno per ogni lettera di ogni parola
  const statuses = getLettersStatus(words, userInput);

  return (
    <div className="home-box IB">
      <div className="keybrd">
        <div className="index">
          <ul>
            <li><span><div className="red"></div></span>Little finger</li>
            <li><span><div className="orange"></div></span>Ring finger</li>
            <li><span><div className="green"></div></span>Middle finger</li>
            <li><span><div className="blue"></div></span>Index finger</li>
            <li><span><div className="azure"></div></span>Thumb</li>
          </ul>
        </div>
        <img src={keybrd} alt="" />
      </div>
      <div className="text">
        {words.map((word, wIdx) => (
          <span key={wIdx} className="word">
            {word.split("").map((letter, lIdx) => (
              <span key={lIdx} className={statuses[wIdx]?.[lIdx]}>
                {letter}
              </span>
            ))}
          </span>
        ))}
      </div>
      <div className="text-area">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          placeholder="Write Here.."
        />
      </div>
    </div>
  );
}

export default Home;
