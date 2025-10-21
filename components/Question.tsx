
import React from 'react';
import { Question as QuestionType } from '../types';

interface QuestionProps {
  question: QuestionType;
  questionNumber: number;
  totalQuestions: number;
  onAnswerSelect: (answer: string) => void;
  selectedAnswer: string | null;
}

const Question: React.FC<QuestionProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswerSelect,
  selectedAnswer,
}) => {
  const isAnswered = selectedAnswer !== null;

  const getButtonClass = (option: string) => {
    let baseClass =
      'w-full p-4 my-2 text-left rounded-lg border-2 transition-all duration-300 transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-amber-400';

    if (!isAnswered) {
      return `${baseClass} bg-slate-800 border-slate-600 hover:bg-slate-700 hover:border-amber-400 hover:scale-105`;
    }

    const isCorrect = option === question.correctAnswer;
    const isSelected = option === selectedAnswer;

    if (isCorrect) {
      return `${baseClass} bg-green-600/70 border-green-500 scale-105 cursor-not-allowed`;
    }
    if (isSelected && !isCorrect) {
      return `${baseClass} bg-red-600/70 border-red-500 cursor-not-allowed`;
    }
    return `${baseClass} bg-slate-800 border-slate-600 opacity-60 cursor-not-allowed`;
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-amber-100 leading-tight" dangerouslySetInnerHTML={{ __html: question.question }} />
      <div className="flex flex-col">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswerSelect(option)}
            disabled={isAnswered}
            className={getButtonClass(option)}
            dangerouslySetInnerHTML={{ __html: option }}
          />
        ))}
      </div>
    </div>
  );
};

export default Question;
