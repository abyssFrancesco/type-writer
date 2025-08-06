import React, { useEffect } from "react";
import "./Home.css";

function Home() {
  const url = "https://random-word-api.herokuapp.com/word?number=20";

  // Funzione che prende le parole dall’API
  const fetchWord = async () => {
    try {
      const res = await fetch(url);
      const data = await res.json(); // <-- SERVE "await"
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  // Chiamala una sola volta quando il componente si monta
  useEffect(() => {
    fetchWord();
  }, []);

  return (
    <div className="home-box IB">
      <div className="text IB">
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet cumque dicta dolor delectus provident. Quaerat consequuntur qui ex beatae eius.</p>
      </div>
    </div>
  );
}

export default Home;