import './App.css';
import { useState } from "react";

const flashcards = [
  { front: "etorno saludable", back: "renewable energy" },
  { front: "petróleo", back: "oil" },
  { front: "recursos naturales", back: "natural resources" },
  { front: "huerta", back: "vegetable garden" },
  { front: "prodencia local", back: "local origin" },
  { front: "caducidad", back: "expiration date" },
  { front: "cadenas de moda", back: "fashion chains" },
  { front: "consumidor", back: "consumer" },
  { front: "comprar a granel", back: "to buy in bulk" },
  { front: "durar", back: "to last" },
  { front: "vertedero", back: "garbage dump" },
  { front: "grupo de consumo", back: "co-op" },
  { front: "ahorrar dinero", back: "to save money" },
];

const App = () => {

  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  
  const flipCard = () => setIsFlipped(!isFlipped);
  const nextCard = () => {
    setIsFlipped(false); 
    setCardIndex((prev) => (prev + 1) % flashcards.length);
  };

  const changeCard = () => {
    if (!isFlipped) {
      flipCard();
    } else {
      nextCard();
    }
  };

  return (
    <div className="App">
      <div className="header">
        <h1>Spanish Flashcards</h1>
        <h2>Learn some  words in Spanish about the environment</h2>
        <p>Total cards: {flashcards.length}</p>
      </div>
      <div className="container">
        <div
        className={`card ${isFlipped ? "flipped" : ""}`}
        onClick={flipCard}
        >
          <div className="card-inner">
            <div className="card-front">
              {flashcards[cardIndex].front}
            </div>
            <div className="card-back">
              {flashcards[cardIndex].back}
            </div>
          </div>
        </div>

        <button onClick={changeCard}>⟶</button>
      </div>
    </div>

  );
};

export default App