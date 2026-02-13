import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Book, Hash, Activity, Database, Brain, Network, Calculator, Sparkles, Loader2, X, ArrowLeft, ArrowRight, RotateCcw, Share2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { NeoCard, NeoBadge, NeoButton } from '../components/NeoComponents';
import { SYLLABUS_DATA } from '../constants';
import { generateStudyNotes, regenerateStudyNotePage } from '../services/geminiService';
import { SubTopic } from '../types';

const Syllabus: React.FC = () => {
  const [expandedTopics, setExpandedTopics] = useState<string[]>([]);
  const [activeNoteSubtopic, setActiveNoteSubtopic] = useState<SubTopic | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  
  // State for AI generation
  const [aiNotes, setAiNotes] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  const toggleTopic = (id: string) => {
    setExpandedTopics(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const openNotes = async (sub: SubTopic) => {
    setActiveNoteSubtopic(sub);
    setCurrentPage(0);
    setAiNotes([]); // Clear previous notes
    setIsGenerating(true);

    try {
        const generatedPages = await generateStudyNotes(sub.title, sub.level);
        setAiNotes(generatedPages);
    } catch (e) {
        setAiNotes(["Error generating notes. Please try again."]);
    } finally {
        setIsGenerating(false);
    }
  };

  const handleRegeneratePage = async () => {
    if (!activeNoteSubtopic) return;
    
    setIsRegenerating(true);
    try {
        const newContent = await regenerateStudyNotePage(
            activeNoteSubtopic.title, 
            activeNoteSubtopic.level, 
            currentPage
        );
        
        setAiNotes(prev => {
            const newNotes = [...prev];
            newNotes[currentPage] = newContent;
            return newNotes;
        });
    } catch (e) {
        console.error("Failed to regenerate page", e);
    } finally {
        setIsRegenerating(false);
    }
  };

  const getIcon = (iconName?: string) => {
    switch(iconName) {
      case 'Hash': return <Hash />;
      case 'Calculator': return <Calculator />;
      case 'Network': return <Network />;
      case 'Database': return <Database />;
      case 'Brain': return <Brain />;
      default: return <Book />;
    }
  }

  const getLevelColor = (level: string) => {
    switch(level) {
        case 'Basic': return 'green';
        case 'Intermediate': return 'yellow';
        case 'Advanced': return 'pink';
        default: return 'blue';
    }
  }

  return (
    <div className="space-y-6">
       <div className="border-b-3 border-black pb-6 bg-white p-6 shadow-neo-sm">
        <h1 className="text-3xl font-black uppercase tracking-tighter">Syllabus Tree</h1>
        <p className="mt-1 font-bold text-gray-600">Complete GATE DA 2026 Roadmap</p>
      </div>

      <div className="grid gap-4">
        {SYLLABUS_DATA.map((topic) => (
          <div key={topic.id} className="relative group">
            <NeoCard 
              className={`flex items-center justify-between p-5 transition-all ${expandedTopics.includes(topic.id) ? 'bg-neo-yellow' : 'bg-white'}`}
              onClick={() => toggleTopic(topic.id)}
            >
              <div className="flex items-center gap-4">
                 <div className="bg-black text-white border-2 border-white p-3 shadow-sm">
                    {getIcon(topic.icon)}
                 </div>
                 <h2 className="text-xl font-black uppercase">{topic.title}</h2>
              </div>
              <div className="border-2 border-black bg-white p-1">
                 {expandedTopics.includes(topic.id) ? <ChevronDown /> : <ChevronRight />}
              </div>
            </NeoCard>

            {expandedTopics.includes(topic.id) && (
              <div className="ml-8 mt-4 space-y-4 border-l-4 border-black pl-8 pb-4">
                {topic.subtopics.map((sub: SubTopic) => (
                  <div key={sub.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-none border-3 border-black bg-white p-4 shadow-neo-sm hover:bg-gray-50 transition-all">
                    <div>
                         <div className="flex items-center gap-3">
                            <span className="text-lg font-bold">{sub.title}</span>
                            <NeoBadge color={getLevelColor(sub.level)}>{sub.level}</NeoBadge>
                         </div>
                    </div>
                    
                    <div className="flex gap-2">
                        <NeoButton 
                          size="sm"
                          variant="secondary"
                          onClick={() => openNotes(sub)}
                          className="hover:bg-neo-purple hover:text-white"
                        >
                          <Sparkles size={16} className="mr-2" /> AI Notes
                        </NeoButton>
                        <NeoButton 
                            size="sm"
                            variant="secondary"
                            className="hover:bg-neo-green"
                        >
                          <Activity size={16} className="mr-2"/> Practice
                        </NeoButton>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Notes Modal */}
      {activeNoteSubtopic && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative flex max-h-[95vh] h-[850px] w-full max-w-5xl flex-col bg-[#fffdf5] border-4 border-black shadow-[12px_12px_0px_0px_rgba(255,255,255,1)]">
             
             {/* Modal Header */}
             <div className="flex items-center justify-between border-b-3 border-black bg-neo-purple p-4 text-white">
                <div className="flex items-center gap-3">
                    <div className="bg-white text-black p-2 border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                        <Book className="h-6 w-6" /> 
                    </div>
                    <div>
                        <h2 className="text-xl font-black uppercase leading-none shadow-black drop-shadow-md">{activeNoteSubtopic.title}</h2>
                        <div className="flex items-center gap-2 mt-1">
                             <span className="text-xs font-bold uppercase tracking-widest bg-black px-2 py-0.5">AI Generated Notes</span>
                             {!isGenerating && (
                                <button 
                                  onClick={handleRegeneratePage}
                                  disabled={isRegenerating}
                                  className="flex items-center gap-1 bg-neo-yellow text-black px-2 py-0.5 text-xs font-bold border-2 border-black hover:brightness-110 disabled:opacity-50"
                                >
                                  <RotateCcw size={12} className={isRegenerating ? "animate-spin" : ""} />
                                  {isRegenerating ? 'Fixing...' : 'Regenerate Page'}
                                </button>
                             )}
                        </div>
                    </div>
                </div>
                <button 
                  onClick={() => setActiveNoteSubtopic(null)}
                  className="bg-white text-black border-2 border-black p-2 hover:bg-neo-pink transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1"
                >
                  <X size={24} />
                </button>
             </div>
             
             {/* Content Area */}
             <div className="flex-1 overflow-y-auto p-6 md:p-10 relative">
                
                {/* Book Spine Decoration */}
                <div className="absolute left-0 top-0 bottom-0 w-2 bg-gradient-to-r from-gray-300 to-white z-10 border-r border-gray-400 opacity-50 md:block hidden"></div>

                {(isGenerating || isRegenerating) ? (
                    <div className="flex h-full flex-col items-center justify-center space-y-6 text-center animate-pulse">
                        <div className="relative">
                            <div className="absolute inset-0 bg-neo-blue blur-xl opacity-50 rounded-full"></div>
                            <Loader2 className="relative h-16 w-16 animate-spin text-black" />
                        </div>
                        
                        <div>
                            <h3 className="text-3xl font-black uppercase mb-2">
                                {isRegenerating ? "Polishing Content..." : "Writing Chapter..."}
                            </h3>
                            <p className="font-medium text-gray-500 max-w-md mx-auto">
                                Our AI Professor is strictly formatting definitions, LaTeX math, and examples for 
                                <span className="bg-neo-yellow px-1 mx-1 border border-black">{activeNoteSubtopic.title}</span>
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="max-w-4xl mx-auto bg-white border-2 border-gray-100 p-8 shadow-sm min-h-full">
                         <div className="flex justify-between items-start mb-6 border-b-2 border-gray-100 pb-4">
                            <span className="font-mono text-xs text-gray-400">PAGE {currentPage + 1} OF {aiNotes.length}</span>
                            <div className="flex gap-2">
                                <Share2 size={16} className="text-gray-400 cursor-pointer hover:text-black"/>
                            </div>
                         </div>

                        <div className="prose prose-lg prose-headings:font-black prose-headings:uppercase prose-p:text-gray-800 prose-p:leading-relaxed prose-strong:bg-neo-yellow/30 prose-code:text-neo-pink prose-code:bg-black/5 prose-code:px-1 prose-pre:bg-gray-900 prose-pre:text-white">
                           <ReactMarkdown
                            remarkPlugins={[remarkMath]}
                            rehypePlugins={[rehypeKatex]}
                           >
                              {aiNotes[currentPage] || "No content generated."}
                           </ReactMarkdown>
                        </div>
                    </div>
                )}
             </div>
             
             {/* Footer / Pagination Controls */}
             {!isGenerating && !isRegenerating && (
                 <div className="border-t-3 border-black bg-white p-4 flex items-center justify-between shadow-[0px_-4px_10px_rgba(0,0,0,0.05)]">
                    <NeoButton 
                        onClick={() => setCurrentPage(prev => Math.max(0, prev - 1))}
                        disabled={currentPage === 0}
                        variant="secondary"
                        className="flex items-center gap-2"
                        size="sm"
                    >
                      <ArrowLeft size={18} /> Prev Page
                    </NeoButton>
                    
                    {/* Page Indicators */}
                    <div className="hidden md:flex gap-3">
                        {aiNotes.map((_, idx) => (
                            <button
                                key={idx} 
                                onClick={() => setCurrentPage(idx)}
                                className={`h-4 w-4 border-2 border-black transition-all ${currentPage === idx ? 'bg-neo-pink rotate-45 scale-110' : 'bg-white hover:bg-gray-200'}`}
                            />
                        ))}
                    </div>

                    <NeoButton 
                        onClick={() => setCurrentPage(prev => Math.min(aiNotes.length - 1, prev + 1))}
                        disabled={currentPage === aiNotes.length - 1}
                        className="flex items-center gap-2 bg-neo-yellow text-black"
                        size="sm"
                    >
                      Next Page <ArrowRight size={18} />
                    </NeoButton>
                 </div>
             )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Syllabus;