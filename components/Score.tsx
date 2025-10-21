
import React from 'react';

interface ScoreProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
}

const Score: React.FC<ScoreProps> = ({ score, totalQuestions, onPlayAgain }) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  const getFeedback = () => {
    if (percentage === 100) return "Perfect Score! You're a history virtuoso!";
    if (percentage >= 80) return "Excellent! Your knowledge is truly impressive.";
    if (percentage >= 60) return "Great job! You know your British history well.";
    if (percentage >= 40) return "Not bad! A solid effort.";
    return "A valiant attempt! Time to hit the history books.";
  };

  return (
    <div className="text-center bg-slate-800 p-8 rounded-xl shadow-2xl w-full max-w-lg animate-fade-in">
      <h2 className="text-4xl font-bold mb-4 text-amber-300">Quiz Complete!</h2>
      <p className="text-xl mb-2 text-slate-300">You scored</p>
      <p className="text-6xl font-extrabold mb-4 text-white">
        {score} <span className="text-3xl font-medium text-slate-400">/ {totalQuestions}</span>
      </p>
      <p className="text-2xl font-semibold text-amber-200 mb-8">{getFeedback()}</p>
      <button
        onClick={onPlayAgain}
        className="px-8 py-4 bg-amber-500 text-slate-900 font-bold rounded-lg text-lg hover:bg-amber-400 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-amber-400"
      >
        Play Again
      </button>
    </div>
  );
};

export default Score;
