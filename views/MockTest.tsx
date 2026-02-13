import React from 'react';
import { NeoCard, NeoButton } from '../components/NeoComponents';
import { MOCK_TEST_1 } from '../constants';
import { Clock, AlertTriangle } from 'lucide-react';

const MockTestView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="border-b-2 border-black pb-4">
        <h1 className="text-3xl font-bold uppercase">Mock Tests</h1>
        <p className="mt-1 font-medium text-gray-600">Simulate the real GATE exam environment.</p>
      </div>

      <NeoCard className="flex flex-col items-start gap-6 bg-white p-8 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
           <h2 className="text-2xl font-bold">{MOCK_TEST_1.title}</h2>
           <div className="flex flex-wrap gap-4 text-sm font-bold text-gray-600">
             <span className="flex items-center gap-1"><Clock size={16} /> {MOCK_TEST_1.durationMinutes} Minutes</span>
             <span>•</span>
             <span>{MOCK_TEST_1.totalQuestions} Questions</span>
             <span>•</span>
             <span>100 Marks</span>
           </div>
           <p className="max-w-md text-gray-500">
             This full-length test covers the entire syllabus including Probability, Linear Algebra, ML, AI, and DBMS.
           </p>
        </div>
        
        <div className="flex flex-col gap-3">
           <NeoButton className="w-full whitespace-nowrap bg-neo-green">Start Test</NeoButton>
           <NeoButton variant="secondary" className="w-full">View Syllabus</NeoButton>
        </div>
      </NeoCard>
      
      <div className="grid gap-6 md:grid-cols-2">
        <NeoCard className="bg-neo-pink/20 border-dashed">
            <div className="flex items-center gap-2 font-bold mb-2">
                <AlertTriangle className="text-neo-pink"/>
                Important Instructions
            </div>
            <ul className="list-disc pl-5 space-y-1 font-medium text-sm">
                <li>The clock will be set at the server.</li>
                <li>The countdown timer in the top right corner of screen will display the remaining time available.</li>
                <li>You can shuffle between sections anytime.</li>
                <li>Use the scribble pad for rough work.</li>
            </ul>
        </NeoCard>

        <NeoCard color="blue" className="flex items-center justify-center">
            <div className="text-center">
                <h3 className="text-xl font-bold mb-2">Past Performance</h3>
                <p className="font-medium">No tests attempted yet.</p>
            </div>
        </NeoCard>
      </div>
    </div>
  );
};

export default MockTestView;