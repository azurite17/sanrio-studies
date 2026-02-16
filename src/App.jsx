import { useState } from 'react';
import './App.css';

const cardSetTitle = "Sanrio Character Studies";
const cardSetDescription = "Guess the character, learn the facts! How well do you know your Sanrio friends?";

const cards = [
  {
    question: "This character is a cheerful, white kitten who wears a red bow on her left ear.",
    answer: "Hello Kitty",
    difficulty: "easy",
    image: null,
  },
  {
    question: "Who is this character?",
    answer: "Kuromi",
    difficulty: "easy",
    image: "/images/kuromi.webp",
  },
  {
    question: "A kind-hearted girl rabbit who always wears a red or pink hood that covers her ears.",
    answer: "My Melody",
    difficulty: "easy",
    image: null,
  },
  {
    question: "This character is an intelligent and curious black cat born in Chocotown.",
    answer: "Chococat",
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
    question: "A shy white puppy with floppy ears that look like wings and a tail that resembles a cinnamon roll.",
    answer: "Cinnamoroll",
    difficulty: "easy",
    image: null,
  },
  {
    question: "A lazy egg-shaped character who loves pudding.",
    answer: "Gudetama",
    difficulty: "medium",
    image: null,
  },
  {
    question: "A golden retriever who loves pudding and always wears a brown beret.",
    answer: "Pompompurin",
    difficulty: "medium",
    image: "/images/pompompurin.jpeg",
  },
  {
    question: "What is the name of this character?",
    answer: "Usahana",
    difficulty: "medium",
    image: "/images/usahana.webp",
  },
  {
    question: "How tall is Hello Kitty in terms of apples?",
    answer: "5 apples",
    difficulty: "hard",
    image: null,
  },
  {
    question: "Charmmy Kitty is the pet of whom?",
    answer: "Hello Kitty",
    difficulty: "medium",
    image: "/images/charmmykitty.png",
  },
  {
    question: "What is the name of Kuromi's sidekick?",
    answer: "Baku",
    difficulty: "hard",
    image: null,
  },
  {
    question: "What type of animal is Keroppi?",
    answer: "Frog",
    difficulty: "medium",
    image: "/images/keroppi.webp",
  }
];

const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const App = () => {
  const [orderedCards, setOrderedCards] = useState([...cards]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentCard = orderedCards[currentCardIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentCardIndex < orderedCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleShuffle = () => {
    setOrderedCards(shuffleArray(orderedCards));
    setCurrentCardIndex(0);
    setIsFlipped(false);
  };

  const isFirstCard = currentCardIndex === 0;
  const isLastCard = currentCardIndex === orderedCards.length - 1;

  return (
    <div className="App">
      <div className="header">
        <h1 className="card-set-title">{cardSetTitle}</h1>
        <p className="card-set-description">{cardSetDescription}</p>
        <p className="card-count">Number of cards: {orderedCards.length}</p>
      </div>

      <div className="flashcard-wrapper">
        <div key={currentCardIndex} className={`flashcard difficulty-${currentCard.difficulty} ${isFlipped ? 'flipped' : ''}`} onClick={handleFlip}>
          <div className="flashcard-inner">
            <div className="flashcard-front">
              {currentCard.image && (
                <img src={currentCard.image} alt="" className="flashcard-image" />
              )}
              <p className="flashcard-content">{currentCard.question}</p>
            </div>
            <div className="flashcard-back">
              <p className="flashcard-content">{currentCard.answer}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="nav-buttons">
        <button
          className="nav-button"
          onClick={handlePrevious}
          disabled={isFirstCard}
          aria-label="Previous card"
        >
          Previous
        </button>
        <button
          className="nav-button nav-button-shuffle"
          onClick={handleShuffle}
          aria-label="Shuffle cards"
        >
          Shuffle
        </button>
        <button
          className="nav-button"
          onClick={handleNext}
          disabled={isLastCard}
          aria-label="Next card"
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App