import React, { useState } from 'react';
import { NeoCard, NeoButton, NeoBadge } from '../components/NeoComponents';
import { MOCK_QUESTIONS } from '../constants';
import { CheckCircle, XCircle, HelpCircle, ArrowRight } from 'lucide-react';

const Practice: React.FC = () => {
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const question = MOCK_QUESTIONS[currentQuestionIdx];

  const handleNext = () => {
    setShowAnswer(false);
    setSelectedOption(null);
    setCurrentQuestionIdx((prev) => (prev + 1) % MOCK_QUESTIONS.length);
  };

  const checkAnswer = (option: string) => {
    setSelectedOption(option);
    setShowAnswer(true);
  };

  const getQuestionTypeColor = (type: string) => {
      if(type === 'MCQ') return 'blue';
      if(type === 'MSQ') return 'yellow';
      return 'pink';
  }

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center gap-8">
      
      {/* Progress Bar */}
      <div className="w-full max-w-3xl">
         <div className="flex justify-between mb-2 font-bold text-sm uppercase">
            <span>Progress</span>
            <span>{currentQuestionIdx + 1} / {MOCK_QUESTIONS.length}</span>
         </div>
         <div className="w-full h-4 border-2 border-black bg-white rounded-full p-0.5">
             <div 
               className="h-full bg-neo-green rounded-full transition-all duration-300 border border-black"
               style={{ width: `${((currentQuestionIdx + 1) / MOCK_QUESTIONS.length) * 100}%`}}
             ></div>
         </div>
      </div>

      <NeoCard className="w-full max-w-3xl bg-white p-0 overflow-hidden" hoverEffect={false}>
        {/* Header */}
        <div className="bg-gray-50 border-b-3 border-black p-6 flex justify-between items-center">
            <h2 className="text-xl font-black uppercase tracking-tight">Practice Arena</h2>
            <NeoBadge color={getQuestionTypeColor(question.type)} className="text-sm px-3 py-1">{question.type}</NeoBadge>
        </div>

        {/* Question Body */}
        <div className="p-8">
            <h3 className="mb-8 text-2xl font-bold leading-relaxed font-mono">
            <span className="mr-2 text-gray-400 select-none">Q{currentQuestionIdx + 1}.</span>
            {question.text}
            </h3>

            {question.options && (
            <div className="grid gap-4">
                {question.options.map((option, idx) => {
                    const isSelected = selectedOption === option;
                    const isCorrect = option === question.correctAnswer;
                    
                    let btnClass = "w-full text-left p-4 border-3 border-black font-bold transition-all relative group ";
                    
                    if (showAnswer) {
                        if (isCorrect) btnClass += "bg-neo-green text-black shadow-none translate-y-1 ";
                        else if (isSelected && !isCorrect) btnClass += "bg-neo-pink text-black opacity-80 ";
                        else btnClass += "bg-gray-100 text-gray-400 border-gray-300 ";
                    } else {
                        if (isSelected) btnClass += "bg-neo-blue text-black shadow-neo-sm ";
                        else btnClass += "bg-white hover:bg-yellow-50 hover:shadow-neo-sm hover:-translate-y-1 ";
                    }

                    return (
                        <button
                            key={idx}
                            onClick={() => !showAnswer && checkAnswer(option)}
                            className={btnClass}
                            disabled={showAnswer}
                        >
                            <div className="flex items-center gap-4">
                                <span className={`flex h-8 w-8 items-center justify-center border-2 border-black rounded-full text-sm ${showAnswer && isCorrect ? 'bg-white' : 'bg-black text-white'}`}>
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                <span>{option}</span>
                                
                                {showAnswer && isCorrect && <CheckCircle className="ml-auto" />}
                                {showAnswer && isSelected && !isCorrect && <XCircle className="ml-auto" />}
                            </div>
                        </button>
                    )
                })}
            </div>
            )}

            {question.type === 'NAT' && (
                <div className="mt-6 bg-yellow-50 border-3 border-black p-6">
                    <label className="block font-bold mb-2">Your Numerical Answer:</label>
                    <div className="flex gap-4">
                        <input 
                            type="text" 
                            placeholder="Type value..." 
                            className="flex-1 border-3 border-black p-3 font-mono text-xl font-bold outline-none focus:shadow-neo transition-all"
                            disabled={showAnswer}
                        />
                        {!showAnswer && (
                            <NeoButton onClick={() => setShowAnswer(true)} variant="primary">Check</NeoButton>
                        )}
                    </div>
                </div>
            )}
        </div>

        {/* Explanation Footer */}
        {showAnswer && (
          <div className="border-t-3 border-black bg-neo-yellow p-6 animate-in slide-in-from-bottom-2">
            <div className="mb-2 flex items-center gap-2 font-black uppercase text-sm">
                <HelpCircle size={18}/> Explanation
            </div>
            <p className="font-medium text-lg border-l-4 border-black pl-4 py-1">
                {question.explanation}
            </p>
          </div>
        )}
      </NeoCard>

      <div className="flex gap-4 w-full max-w-3xl justify-end">
        <NeoButton 
            variant="secondary" 
            onClick={() => setShowAnswer(!showAnswer)}
            disabled={!selectedOption && question.type !== 'NAT'}
        >
            {showAnswer ? 'Hide Solution' : 'Show Solution'}
        </NeoButton>
        <NeoButton 
            onClick={handleNext} 
            className="bg-black text-white hover:bg-gray-800"
            size="lg"
            icon={<ArrowRight />}
        >
            Next
        </NeoButton>
      </div>
    </div>
  );
};

export default Practice;