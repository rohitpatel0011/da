import React from 'react';
import { 
  BookOpen, 
  PenTool, 
  BarChart2, 
  Activity, 
  RotateCcw, 
  BrainCircuit,
  ArrowRight,
  Flame,
  Calendar
} from 'lucide-react';
import { NeoCard, NeoBadge } from '../components/NeoComponents';
import { AppView } from '../types';

interface DashboardProps {
  onNavigate: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const dashboardItems = [
    {
      title: 'Full Syllabus',
      description: 'Track your progress through the complete Tree Structure.',
      icon: BookOpen,
      view: AppView.SYLLABUS,
      color: 'yellow' as const,
      stat: '42% Done'
    },
    {
      title: 'Topic Practice',
      description: 'MCQ, MSQ, and NAT questions for every topic.',
      icon: PenTool,
      view: AppView.PRACTICE,
      color: 'pink' as const,
      stat: '150 Questions'
    },
    {
      title: 'Mock Tests',
      description: 'Full length GATE level mock tests (3 Hours).',
      icon: Activity,
      view: AppView.MOCK_TEST,
      color: 'green' as const,
      stat: '1 Attempted'
    },
    {
      title: 'Analytics',
      description: 'Analyze weak areas and predicted GATE score.',
      icon: BarChart2,
      view: AppView.ANALYTICS,
      color: 'blue' as const,
      stat: 'Top 15%'
    },
    {
      title: 'Revision',
      description: 'Spaced repetition flashcards and error log.',
      icon: RotateCcw,
      view: AppView.REVISION,
      color: 'purple' as const,
      stat: '12 Cards Due'
    },
    {
      title: 'AI Doubt Solver',
      description: 'Instant explanations via Gemini 3 Flash.',
      icon: BrainCircuit,
      view: AppView.DOUBT_SOLVER,
      color: 'offwhite' as const,
      stat: 'Always Online'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b-3 border-black pb-6">
        <div>
           <div className="inline-block bg-neo-yellow px-2 py-1 text-xs font-bold border-2 border-black mb-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              GATE 2026 PREPARATION
           </div>
           <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">
             Dashboard
           </h1>
           <p className="mt-2 font-medium text-lg text-gray-600 max-w-lg">
             Your command center for Data Science & AI excellence. Keep pushing!
           </p>
        </div>
        
        {/* Quick Stats Widget */}
        <div className="flex gap-4">
            <NeoCard className="p-4 flex items-center gap-3 bg-white" hoverEffect={false}>
                <div className="bg-orange-100 p-2 rounded-full border-2 border-black">
                   <Flame className="text-orange-500 fill-orange-500" />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase text-gray-500">Day Streak</p>
                    <p className="text-xl font-black">12 Days</p>
                </div>
            </NeoCard>
            <NeoCard className="p-4 flex items-center gap-3 bg-white" hoverEffect={false}>
                 <div className="bg-blue-100 p-2 rounded-full border-2 border-black">
                   <Calendar className="text-blue-500" />
                </div>
                <div>
                    <p className="text-xs font-bold uppercase text-gray-500">Exam In</p>
                    <p className="text-xl font-black">186 Days</p>
                </div>
            </NeoCard>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {dashboardItems.map((item) => (
          <NeoCard 
            key={item.title} 
            color={item.color}
            onClick={() => onNavigate(item.view)}
            className="group relative flex h-72 flex-col justify-between overflow-visible"
          >
            {/* Floating Icon Decoration */}
            <div className="absolute -right-8 -top-8 rounded-full border-3 border-black bg-white p-6 opacity-40 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 group-hover:opacity-100">
              <item.icon size={60} strokeWidth={1.5} />
            </div>
            
            <div className="relative z-10">
              <div className="mb-4 inline-flex items-center justify-center rounded-none border-2 border-black bg-white p-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:bg-black group-hover:text-white transition-colors">
                <item.icon size={28} />
              </div>
              <h3 className="mb-2 text-3xl font-black uppercase leading-none tracking-tight">{item.title}</h3>
              <p className="font-medium text-gray-900 border-l-2 border-black pl-3">{item.description}</p>
            </div>

            <div className="relative z-10 flex w-full items-end justify-between border-t-2 border-black/20 pt-4 mt-2">
              <NeoBadge className="bg-white">{item.stat}</NeoBadge>
              <div className="flex items-center gap-2 font-bold group-hover:underline">
                Open <ArrowRight size={18} />
              </div>
            </div>
          </NeoCard>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;