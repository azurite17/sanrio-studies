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
    question: "How tall is Hello Kitty in terms of apples? Hint: Answer in the format of 'X apples'",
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

const normalizeForComparison = (str) => {
  return str
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .trim()
    .replace(/\s+/g, ' ');
};

const PARTIAL_MATCH_THRESHOLD = 0.66; // Guess must be at least 66% of answer length for partial matches

const getCardKey = (card) => `${card.question}|${card.answer}`;

const checkAnswer = (guess, answer) => {
  if (!guess || !guess.trim()) return false;
  const normalizedGuess = normalizeForComparison(guess);
  const normalizedAnswer = normalizeForComparison(answer);
  if (normalizedGuess === normalizedAnswer) return true;
  if (normalizedGuess.includes(normalizedAnswer)) return true; // User typed full answer + extra
  if (normalizedAnswer.includes(normalizedGuess)) {
    return normalizedGuess.length >= normalizedAnswer.length * PARTIAL_MATCH_THRESHOLD;
  }
  return false;
};

const App = () => {
  const [orderedCards, setOrderedCards] = useState([...cards]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [userGuess, setUserGuess] = useState('');
  const [feedback, setFeedback] = useState(null); // null | 'correct' | 'incorrect'
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [masteredCardKeys, setMasteredCardKeys] = useState(new Set());

  const pool = orderedCards.filter((c) => !masteredCardKeys.has(getCardKey(c)));
  const currentCard = pool[currentCardIndex];
  const masteredCards = cards.filter((c) => masteredCardKeys.has(getCardKey(c)));

  const resetGuessState = () => {
    setUserGuess('');
    setFeedback(null);
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentCardIndex < pool.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setIsFlipped(false);
      resetGuessState();
    }
  };

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setIsFlipped(false);
      resetGuessState();
    }
  };

  const handleMarkMastered = () => {
    if (!currentCard) return;
    setMasteredCardKeys((prev) => new Set([...prev, getCardKey(currentCard)]));
    setCurrentCardIndex((prev) => Math.min(prev, Math.max(0, pool.length - 2)));
    setIsFlipped(false);
    resetGuessState();
  };

  const handleShuffle = () => {
    setOrderedCards(shuffleArray(orderedCards));
    setCurrentCardIndex(0);
    setIsFlipped(false);
    resetGuessState();
  };

  const handleSubmitGuess = (e) => {
    e.preventDefault();
    const isCorrect = checkAnswer(userGuess, currentCard.answer);
    setFeedback(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) {
      const newStreak = currentStreak + 1;
      setCurrentStreak(newStreak);
      setLongestStreak((prev) => Math.max(prev, newStreak));
    } else {
      setCurrentStreak(0);
    }
  };

  const isFirstCard = currentCardIndex === 0;
  const isLastCard = currentCardIndex === pool.length - 1;

  return (
    <div className="App">
      <div className="header">
        <h1 className="card-set-title">{cardSetTitle}</h1>
        <p className="card-set-description">{cardSetDescription}</p>
        <p className="card-count">Cards remaining: {pool.length} {masteredCards.length > 0 && `(${masteredCards.length} mastered)`}</p>
        <div className="streak-counters">
          <span className="streak-current">Current streak: {currentStreak}</span>
          <span className="streak-longest">Longest streak: {longestStreak}</span>
        </div>
      </div>

      {pool.length === 0 ? (
        <div className="all-mastered-message">
          <p>All cards mastered! 🎉</p>
          <p>Restart the page to start the deck again :3 </p>
        </div>
      ) : (
        <>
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

      {!isFlipped && (
        <div className="guess-section">
          {feedback === null ? (
            <form onSubmit={handleSubmitGuess} className="guess-form">
              <label htmlFor="guess-input" className="guess-label">
                Your guess:
              </label>
              <input
                id="guess-input"
                type="text"
                className="guess-input"
                value={userGuess}
                onChange={(e) => setUserGuess(e.target.value)}
                placeholder="Type your answer..."
                aria-label="Your guess"
                autoComplete="off"
              />
              <button type="submit" className="nav-button guess-submit">
                Submit
              </button>
            </form>
          ) : (
            <div className={`feedback-message feedback-${feedback}`}>
              {feedback === 'correct' ? (
                <span>Correct. The answer was: {currentCard.answer}</span>
              ) : (
                <div className="feedback-incorrect-content">
                  <span>Incorrect.</span>
                  <p className="feedback-hint">Click the flashcard to reveal the answer or</p>
                  <button
                    type="button"
                    className="nav-button guess-try-again"
                    onClick={() => { setFeedback(null); setUserGuess(''); }}
                  >
                    Try Again
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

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

      <div className="card-actions">
        <button
          type="button"
          className="nav-button nav-button-mastered nav-button-small"
          onClick={handleMarkMastered}
          aria-label="Mark as mastered"
        >
          Mark as mastered
        </button>
      </div>
        </>
      )}

      {masteredCards.length > 0 && (
        <section className="mastered-list" aria-label="Mastered cards">
          <h2 className="mastered-list-title">Mastered cards</h2>
          <ul className="mastered-list-items">
            {masteredCards.map((card) => (
              <li key={getCardKey(card)} className="mastered-list-item">
                {card.answer}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

export default App