import React, { useState } from 'react';
import { NeoCard, NeoButton } from '../components/NeoComponents';
import { RotateCcw, Check, X } from 'lucide-react';

const FLASHCARDS = [
    { id: 1, front: "Bayes' Theorem Formula", back: "P(A|B) = [P(B|A) * P(A)] / P(B)" },
    { id: 2, front: "Rank-Nullity Theorem", back: "Rank(A) + Nullity(A) = Number of Columns (n)" },
    { id: 3, front: "Condition for Eigenvalues of Symmetric Matrix", back: "They are always real numbers." },
    { id: 4, front: "Time Complexity of QuickSort (Average)", back: "O(n log n)" },
];

const Revision: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);

    const handleNext = () => {
        setIsFlipped(false);
        // Small delay to let the card flip back before changing content
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % FLASHCARDS.length);
        }, 300);
    }

    const currentCard = FLASHCARDS[currentIndex];

  return (
    <div className="space-y-6">
       <div className="border-b-2 border-black pb-4">
        <h1 className="text-3xl font-bold uppercase">Rapid Revision</h1>
        <p className="mt-1 font-medium text-gray-600">Spaced repetition to retain concepts.</p>
      </div>

      <div className="flex flex-col items-center justify-center py-10">
          <div 
            className="perspective-1000 relative h-64 w-full max-w-md cursor-pointer group"
            onClick={() => setIsFlipped(!isFlipped)}
          >
              <div 
                 className={`preserve-3d relative h-full w-full transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}
              >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0">
                      <NeoCard color="blue" className="flex h-full w-full flex-col items-center justify-center text-center">
                          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-600 mb-2">Topic / Concept</h3>
                          <p className="text-2xl font-bold">{currentCard.front}</p>
                          <p className="mt-8 text-xs font-bold text-gray-500">(Click to flip)</p>
                      </NeoCard>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0">
                      <NeoCard color="yellow" className="flex h-full w-full flex-col items-center justify-center text-center">
                          <h3 className="text-sm font-bold uppercase tracking-widest text-gray-600 mb-2">Answer</h3>
                          <p className="text-xl font-bold">{currentCard.back}</p>
                      </NeoCard>
                  </div>
              </div>
          </div>

          <div className="mt-10 flex gap-4">
              <NeoButton variant="danger" onClick={handleNext} className="flex items-center gap-2">
                  <X size={18} /> Hard (Review Soon)
              </NeoButton>
              <NeoButton onClick={handleNext} className="bg-neo-green flex items-center gap-2">
                  <Check size={18} /> Easy (Got it)
              </NeoButton>
          </div>
      </div>
    </div>
  );
};

export default Revision;