import React, { useState, useEffect } from "react";
import "./game.css"; // import the CSS

const cardImages = ["🍎", "🍌", "🍇", "🍓", "🍍", "🥭"];

function shuffleCards() {
  const cards = [...cardImages, ...cardImages] // duplicate for pairs
    .sort(() => Math.random() - 0.5)
    .map((emoji, index) => ({
      id: index,
      emoji,
      flipped: false,
      matched: false,
    }));
  return cards;
}

export default function Game() {
  const [cards, setCards] = useState(shuffleCards());
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [matches, setMatches] = useState(0);

  const handleChoice = (card) => {
    if (!disabled && !card.flipped && !card.matched) {
      if (!choiceOne) setChoiceOne(card);
      else if (!choiceTwo) setChoiceTwo(card);

      setCards((prev) =>
        prev.map((c) => (c.id === card.id ? { ...c, flipped: true } : c))
      );
    }
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.emoji === choiceTwo.emoji) {
        setCards((prev) =>
          prev.map((c) =>
            c.emoji === choiceOne.emoji ? { ...c, matched: true } : c
          )
        );
        setMatches((m) => m + 1);
        resetTurn();
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === choiceOne.id || c.id === choiceTwo.id
                ? { ...c, flipped: false }
                : c
            )
          );
          resetTurn();
        }, 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setDisabled(false);
  };

  const restartGame = () => {
    setCards(shuffleCards());
    setChoiceOne(null);
    setChoiceTwo(null);
    setMatches(0);
  };

  return (
    <div className="memory-game-container">
      <h1>Memory Match Game 🧠</h1>
      <h2>Matches: {matches}</h2>

      <div className="memory-grid">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`memory-card ${
              card.flipped || card.matched ? "flipped" : ""
            }`}
            onClick={() => handleChoice(card)}
          >
            {card.flipped || card.matched ? card.emoji : "❓"}
          </div>
        ))}
      </div>

      {matches === cardImages.length && <h2>🎉 You Won!</h2>}

      <button className="restart-button" onClick={restartGame}>
        Restart Game
      </button>
    </div>
  );
}
