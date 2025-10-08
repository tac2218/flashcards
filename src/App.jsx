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
  const [userInput, setUserInput] = useState("");
  const [feedback, setFeedback] = useState("");
  
  const flipCard = () => setIsFlipped(!isFlipped);
  
  const nextCard = () => {
    if (cardIndex < flashcards.length - 1) {
      setIsFlipped(false); 
      setCardIndex(cardIndex + 1);
      setUserInput("");
      setFeedback("");
    }
  };

  const prevCard = () => {
    if (cardIndex > 0) {
      setIsFlipped(false);
      setCardIndex(cardIndex - 1);
      setUserInput("");
      setFeedback("");
    }
  };

  const checkAnswer = () => {
    const correctAnswer = flashcards[cardIndex].back.toLowerCase().trim();
    const userAnswer = userInput.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      
      setFeedback("Correct!");
    }
    else {
      setFeedback("Incorrect. Try again")
    }
  }



  return (
    <div className="App">
      <div className="header">
        <h1>Spanish Flashcards</h1>
        <h3>Learn some  words in Spanish about the environment</h3>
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

        <div className="answer-section">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder= "Type your answer..."
          />
          <button onClick ={checkAnswer}>Submit</button>
        </div>

        <p
          style={{
            color: feedback.includes("Correct") ? "green":
                   feedback.includes("Incorrect") ? "red": "black"
          }}
        >
          {feedback}
        </p>

        <div className="controls">
          {cardIndex > 0 && (
            <button className="nav-button" onClick={prevCard}>
              ⟵
            </button>
          )}
          <button className="flip-button" onClick={flipCard}>
            Flip Card
          </button>

          {cardIndex < flashcards.length - 1 && (
            <button className="nav-button" onClick={nextCard}>
              ⟶
            </button>
          )}
        </div>
      </div>
    </div>

  );
};

export default App