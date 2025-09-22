import { use, useEffect, useState } from "react";
import "./style.css"


const API_URL = "https://cors-anywhere.herokuapp.com/https://api.frontendexpert.io/api/fe/wordle-words";
const WORD_LENGTH = 5;


export default function App() {

  const [solution, setsolution] = useState("");
  const [guesses, setGuesses] = useState(Array(6).fill(null));
  const [currentGuess, setcurrentGuess] = useState("");
  const [IsGameOver, setIsGameOver] = useState(false);


  useEffect(() => {
    const handleType = (event) => {
      if (IsGameOver) {
        return;
      }

      if (event.key === 'Enter') {
        if (currentGuess.length != 5) {
          return;
        };

        const newGuesses = [...guesses];
        newGuesses[guesses.findIndex(val => val == null)] = currentGuess;
        setGuesses(newGuesses);
        setcurrentGuess('');

        const isCorrect = solution === currentGuess;
        if (isCorrect) {
          setIsGameOver(true);
        };
      };

      if (event.key === 'Backspace') {
        setcurrentGuess(currentGuess.slice(0, -1));
        return;
      }

      if (currentGuess.length >= 5) {
        return;
      }
      if (!/^[a-zA-Z]$/.test(event.key)) {
        return;
      }
      setcurrentGuess(oldGuess => oldGuess + event.key.toLowerCase())
    };

    window.addEventListener('keydown', handleType);
    return () => window.removeEventListener('keydown', handleType);
  }, [currentGuess, IsGameOver, solution, guesses])

  useEffect(() => {
    const fetchWord = async () => {
      const response = await fetch(API_URL);
      const words = await response.json();
      const randomWord = words[Math.floor(Math.random() * words.length)];
      setsolution(randomWord.toLowerCase());
      console.log(randomWord);
    };

    fetchWord();
  }, []);


  return (
    <div className="board">
      {
        guesses.map((guess, i) => {
          const isCurrentGuess = i === guesses.findIndex(val => val == null);
          return (<Line key={i} guess={isCurrentGuess ? currentGuess : guess ?? ""} isFinal={!isCurrentGuess && guess != null} solution={solution} />);
        })
      }
      {currentGuess}
    </div>
  );
}

function Line({ guess, isFinal, solution }) {
  const tiles = [];

  for (let i = 0; i < WORD_LENGTH; i++) {
    const char = guess[i];
    let className = 'tile';

    if (isFinal) {
      console.log(solution)
      if (char === solution[i]) {
        className += ' correct ';
      } else if (solution.includes(char)) {
        className += ' close ';
      } else {
        className += ' incorrect ';
      }
    }

    tiles.push(<div key={i} className={className}>{char}</div>)
  }

  return <div className="line">
    {tiles}
  </div>
}