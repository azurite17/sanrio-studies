import { useState } from 'react';
import './App.css';

// Sanrio Character Flashcards - Card Data
// Each card: question, answer, difficulty ("easy"/"medium"/"hard"), image (null or "/images/filename.png")
// To add images: put files in public/images/ and use image: "/images/your-file.png"

const cardSetTitle = "Sanrio Character Flashcards";
const cardSetDescription = "Guess the character, learn the facts! How well do you know your Sanrio friends?";

const cards = [
  {
    question: "This character is a white bobtail kitten who wears a red bow on her left ear.",
    answer: "Hello Kitty",
    difficulty: "easy",
    image: null,
  },
  {
    question: "This character loves motorcycles and wearing black. My Melody's rival.",
    answer: "Kuromi",
    difficulty: "medium",
    image: null,
  },
  {
    question: "A little girl rabbit who always wears a red or pink hood.",
    answer: "My Melody",
    difficulty: "easy",
    image: null,
  },
  {
    question: "This character is My Melody's rival and wears a black jester hat with a pink skull.",
    answer: "Kuromi",
    difficulty: "medium",
    image: null,
  },
  {
    question: "This character is Hello Kitty's twin sister and wears a yellow bow on her right ear.",
    answer: "Mimmy",
    difficulty: "hard",
    image: null,
  },
  {
    question: "A shy white puppy with floppy ears that look like wings, born on a cloud.",
    answer: "Cinnamoroll",
    difficulty: "easy",
    image: null,
  },
  {
    question: "A lazy egg-shaped character who loves pudding.",
    answer: "Gudetama",
    difficulty: "easy",
    image: null,
  },
  {
    question: "A golden retriever who loves pudding and always wears a brown beret.",
    answer: "Pompompurin",
    difficulty: "medium",
    image: null,
  },
  // Add more cards here! Aim for 15-20 total.
];

const App = () => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = cards[currentCardIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    const randomIndex = Math.floor(Math.random() * cards.length);
    setCurrentCardIndex(randomIndex);
    setIsFlipped(false);
  };

  return (
    <div className="App">
      <div className="header">
        <h1 className="card-set-title">{cardSetTitle}</h1>
        <p className="card-set-description">{cardSetDescription}</p>
        <p className="card-count">Number of cards: {cards.length}</p>
      </div>

      <div className="flashcard" onClick={handleFlip}>
        <div className="flashcard-inner">
          {currentCard.image && (
            <img src={currentCard.image} alt="" className="flashcard-image" />
          )}
          <p className="flashcard-content">
            {isFlipped ? currentCard.answer : currentCard.question}
          </p>
        </div>
      </div>

      <button className="next-button" onClick={handleNext}>
        Next
      </button>
    </div>
  )
}

export default App