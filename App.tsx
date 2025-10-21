
import React, { useState, useEffect, useCallback } from 'react';
import { Question as QuestionType, QuizState } from './types';
import { TOTAL_QUESTIONS } from './constants';
import { fetchQuizQuestions } from './services/geminiService';
import QuestionComponent from './components/Question';
import ScoreComponent from './components/Score';

const App: React.FC = () => {
  const [questions, setQuestions] = useState<QuestionType[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizState, setQuizState] = useState<QuizState>('loading');
  const [error, setError] = useState<string | null>(null);

  const startQuiz = useCallback(async () => {
    setQuizState('loading');
    setError(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    try {
      const fetchedQuestions = await fetchQuizQuestions();
      setQuestions(fetchedQuestions);
      setQuizState('active');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setQuizState('error');
    }
  }, []);

  useEffect(() => {
    startQuiz();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleAnswerSelect = (answer: string) => {
    if (selectedAnswer) return;

    setSelectedAnswer(answer);
    if (answer === questions[currentQuestionIndex].correctAnswer) {
      setScore((prevScore) => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
      setSelectedAnswer(null);
    } else {
      setQuizState('finished');
    }
  };

  const renderContent = () => {
    switch (quizState) {
      case 'loading':
        return (
          <div className="text-center">
            <div className="w-16 h-16 border-8 border-dashed rounded-full animate-spin border-amber-400 mx-auto mb-4"></div>
            <h2 className="text-2xl font-semibold text-slate-300">Generating Your History Challenge...</h2>
          </div>
        );
      case 'error':
        return (
            <div className="text-center bg-red-900/50 border border-red-700 p-8 rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold mb-4 text-red-300">An Error Occurred</h2>
                <p className="text-red-200 mb-6">{error}</p>
                <button
                    onClick={startQuiz}
                    className="px-6 py-3 bg-amber-500 text-slate-900 font-bold rounded-lg hover:bg-amber-400 transition-transform transform hover:scale-105"
                >
                    Try Again
                </button>
            </div>
        );
      case 'active':
        if (questions.length === 0) return null;
        const progress = ((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100;
        return (
          <div className="w-full max-w-3xl bg-slate-800 p-6 md:p-10 rounded-xl shadow-2xl animate-fade-in">
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <p className="text-lg font-bold text-amber-300">Question {currentQuestionIndex + 1} of {TOTAL_QUESTIONS}</p>
                <p className="text-lg font-bold text-slate-300">Score: {score}</p>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-amber-400 h-3 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            <QuestionComponent
              question={questions[currentQuestionIndex]}
              questionNumber={currentQuestionIndex + 1}
              totalQuestions={TOTAL_QUESTIONS}
              onAnswerSelect={handleAnswerSelect}
              selectedAnswer={selectedAnswer}
            />

            {selectedAnswer && (
              <div className="mt-8 text-right animate-fade-in">
                <button
                  onClick={handleNextQuestion}
                  className="px-8 py-3 bg-amber-500 text-slate-900 font-bold rounded-lg text-lg hover:bg-amber-400 transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-amber-400"
                >
                  {currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                </button>
              </div>
            )}
          </div>
        );
      case 'finished':
        return <ScoreComponent score={score} totalQuestions={TOTAL_QUESTIONS} onPlayAgain={startQuiz} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans">
        <style>{`
            @keyframes fade-in {
                from { opacity: 0; transform: translateY(10px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        `}</style>
        <header className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-amber-200">The Ultimate</h1>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">British History Quiz</h1>
        </header>
        <main className="w-full flex justify-center">
            {renderContent()}
        </main>
    </div>
  );
};

export default App;
