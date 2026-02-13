import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  PenTool, 
  BarChart2, 
  RotateCcw, 
  BrainCircuit,
  Menu,
  X,
  GraduationCap,
  LogOut,
  User
} from 'lucide-react';
import { AppView } from './types';
import { NeoButton } from './components/NeoComponents';
import Dashboard from './views/Dashboard';
import Syllabus from './views/Syllabus';
import Practice from './views/Practice';
import MockTestView from './views/MockTest';
import Analytics from './views/Analytics';
import Revision from './views/Revision';
import AIDoubtSolver from './views/AIDoubt';

const App = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard onNavigate={setCurrentView} />;
      case AppView.SYLLABUS:
        return <Syllabus />;
      case AppView.PRACTICE:
        return <Practice />;
      case AppView.MOCK_TEST:
        return <MockTestView />;
      case AppView.ANALYTICS:
        return <Analytics />;
      case AppView.REVISION:
        return <Revision />;
      case AppView.DOUBT_SOLVER:
        return <AIDoubtSolver />;
      default:
        return <Dashboard onNavigate={setCurrentView} />;
    }
  };

  const NavItem = ({ view, icon: Icon, label, colorClass }: { view: AppView; icon: any; label: string; colorClass: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsSidebarOpen(false);
      }}
      className={`group flex w-full items-center gap-4 border-b-2 border-black p-4 text-left font-bold transition-all hover:pl-6 ${
        currentView === view ? `${colorClass} text-black` : 'bg-white text-gray-600 hover:bg-gray-50'
      }`}
    >
      <div className={`rounded-none border-2 border-black p-1.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-transform group-hover:rotate-12 ${currentView === view ? 'bg-white' : 'bg-gray-100'}`}>
        <Icon size={18} />
      </div>
      <span className="uppercase tracking-tight">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden text-black md:flex-row bg-[#f8f7f4]">
      {/* Mobile Header */}
      <div className="flex items-center justify-between border-b-3 border-black bg-neo-yellow p-4 md:hidden">
        <div className="flex items-center gap-2 font-black text-xl tracking-tighter">
           <div className="bg-black text-white p-1"><GraduationCap className="h-6 w-6" /></div>
           GATE DA '26
        </div>
        <NeoButton size="sm" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </NeoButton>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r-3 border-black bg-white transition-transform duration-300 ease-in-out md:static md:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-20 items-center justify-center border-b-3 border-black bg-neo-yellow">
          <div className="flex items-center gap-3">
             <div className="bg-black text-white p-2 border-2 border-white shadow-[2px_2px_0px_0px_rgba(0,0,0,0.5)]">
                <GraduationCap className="h-8 w-8" />
             </div>
             <div>
                <h1 className="text-2xl font-black leading-none">GATE DA</h1>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-800">Prep 2026</p>
             </div>
          </div>
        </div>

        {/* User Profile Snippet */}
        <div className="flex items-center gap-3 border-b-3 border-black bg-neo-purple p-4">
             <div className="rounded-full border-2 border-black bg-white p-2">
                 <User size={20} />
             </div>
             <div className="overflow-hidden">
                 <p className="truncate font-bold text-sm">Aspirant User</p>
                 <p className="text-xs font-medium">Top 1% Goal</p>
             </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto">
          <NavItem view={AppView.DASHBOARD} icon={LayoutDashboard} label="Dashboard" colorClass="bg-neo-yellow" />
          <NavItem view={AppView.SYLLABUS} icon={BookOpen} label="Syllabus" colorClass="bg-neo-blue" />
          <NavItem view={AppView.PRACTICE} icon={PenTool} label="Practice" colorClass="bg-neo-pink" />
          <NavItem view={AppView.MOCK_TEST} icon={BarChart2} label="Mock Tests" colorClass="bg-neo-green" />
          <NavItem view={AppView.ANALYTICS} icon={BarChart2} label="Analytics" colorClass="bg-neo-purple" />
          <NavItem view={AppView.REVISION} icon={RotateCcw} label="Revision" colorClass="bg-neo-yellow" />
          <NavItem view={AppView.DOUBT_SOLVER} icon={BrainCircuit} label="AI Doubt Solver" colorClass="bg-neo-blue" />
        </div>
        
        {/* Footer */}
        <div className="border-t-3 border-black bg-gray-100 p-4">
          <button className="flex w-full items-center justify-center gap-2 border-2 border-black bg-white py-2 font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-red-50 hover:text-red-600 active:translate-y-1 active:shadow-none transition-all">
             <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8">
        <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
           {renderView()}
        </div>
      </div>
    </div>
  );
};

export default App;