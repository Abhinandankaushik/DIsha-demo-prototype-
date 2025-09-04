import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOCK_QUIZ_QUESTIONS } from '../constants';
import Card from '../components/Card';

const QuizPage: React.FC = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const navigate = useNavigate();

  const totalQuestions = MOCK_QUIZ_QUESTIONS.length;
  const currentQuestion = MOCK_QUIZ_QUESTIONS[currentQuestionIndex];
  const progress = ((currentQuestionIndex) / totalQuestions) * 100;

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers({ ...answers, [questionId]: value });
    if (currentQuestionIndex < totalQuestions - 1) {
      setTimeout(() => setCurrentQuestionIndex(currentQuestionIndex + 1), 200);
    } else {
        // Last question answered
        setTimeout(() => navigate('/quiz/results'), 500);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };
  
  const handleFinish = () => {
    navigate('/quiz/results');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 text-center mb-2">Aptitude & Interest Quiz</h1>
      <p className="text-gray-500 text-center mb-8">Answer these questions to help us understand you better.</p>

      <Card className="p-8">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-sky-700">Progress</span>
            <span className="text-sm font-medium text-sky-700">{currentQuestionIndex + 1} / {totalQuestions}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div className="bg-sky-600 h-2.5 rounded-full" style={{ width: `${progress + (1/totalQuestions)*100}%` }}></div>
          </div>
        </div>

        {/* Question */}
        <div className="my-10 text-center">
            <p className="text-lg text-gray-500 mb-2">Question {currentQuestion.id}</p>
            <h2 className="text-2xl font-semibold text-gray-800">{currentQuestion.text}</h2>
        </div>

        {/* Answer Options */}
        <div className="flex items-center justify-between space-x-2">
            <span className="text-sm text-red-500">Strongly Disagree</span>
            {[1, 2, 3, 4, 5].map(value => (
                <button 
                    key={value}
                    onClick={() => handleAnswer(currentQuestion.id, value)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold border-2 transition-transform transform hover:scale-110 ${
                        answers[currentQuestion.id] === value 
                        ? 'bg-sky-600 text-white border-sky-700' 
                        : 'bg-white text-gray-700 border-gray-300'
                    }`}
                >
                    {value}
                </button>
            ))}
            <span className="text-sm text-green-500">Strongly Agree</span>
        </div>
      </Card>
      
      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={handlePrev}
          disabled={currentQuestionIndex === 0}
          className="bg-white text-gray-700 px-6 py-2 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50"
        >
          Previous
        </button>
        {currentQuestionIndex === totalQuestions - 1 ? (
             <button
              onClick={handleFinish}
              className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700"
            >
              Finish & See Results
            </button>
        ) : (
            <button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className="bg-sky-600 text-white px-6 py-2 rounded-md hover:bg-sky-700 disabled:opacity-50"
            >
              Next
            </button>
        )}
      </div>
    </div>
  );
};

export default QuizPage;