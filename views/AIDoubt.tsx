import React, { useState, useRef, useEffect } from 'react';
import { NeoCard, NeoButton, NeoInput } from '../components/NeoComponents';
import { Send, Bot, User, Sparkles, AlertTriangle } from 'lucide-react';
import { ChatMessage } from '../types';
import { getDoubtSolution } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const AIDoubtSolver: React.FC = () => {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "Hello Aspirant! I am your AI Tutor for **GATE DA 2026**. \n\nAsk me any doubt from Probability, Linear Algebra, or ML, and I'll explain it step-by-step.",
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: query, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setIsLoading(true);

    const responseText = await getDoubtSolution(query);

    const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: new Date() };
    setMessages(prev => [...prev, aiMsg]);
    setIsLoading(false);
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col gap-4">
        <div className="border-b-3 border-black pb-4 bg-white p-6 shadow-neo-sm flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-black uppercase flex items-center gap-2 tracking-tight">
                    <Sparkles className="text-neo-yellow fill-neo-yellow" />
                    AI Doubt Solver
                </h1>
                <p className="mt-1 font-bold text-gray-500">Powered by Gemini 3 Flash • <span className="text-green-600">Online</span></p>
            </div>
            <div className="hidden md:block bg-neo-blue px-3 py-1 font-bold border-2 border-black text-sm">
                BETA
            </div>
        </div>

      <NeoCard className="flex-1 overflow-hidden bg-white p-0 flex flex-col border-3" hoverEffect={false}>
        <div className="flex-1 space-y-6 overflow-y-auto p-6 bg-[#f0f0f0] bg-[radial-gradient(#00000011_1px,transparent_1px)] [background-size:16px_16px]">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex w-full animate-in slide-in-from-bottom-2 duration-300 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`flex max-w-[85%] md:max-w-[70%] items-start gap-3 p-4 shadow-neo-sm border-2 border-black ${
                  msg.role === 'user' ? 'bg-black text-white rounded-tl-2xl rounded-bl-2xl rounded-tr-xl' : 'bg-white text-black rounded-tr-2xl rounded-br-2xl rounded-tl-xl'
                }`}
              >
                {msg.role === 'model' && (
                    <div className="mt-1 shrink-0 rounded-full border-2 border-black bg-neo-yellow p-1.5 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                        <Bot size={20} />
                    </div>
                )}
                
                <div className="overflow-hidden font-medium text-base">
                    {msg.role === 'model' ? (
                        <div className="prose prose-sm prose-p:my-1 prose-headings:my-2 max-w-none prose-invert={msg.role === 'user'}">
                             <ReactMarkdown 
                                remarkPlugins={[remarkMath]}
                                rehypePlugins={[rehypeKatex]}
                             >
                                {msg.text}
                             </ReactMarkdown>
                        </div>
                    ) : (
                        msg.text
                    )}
                </div>

                 {msg.role === 'user' && (
                    <div className="mt-1 shrink-0 rounded-full border-2 border-white bg-neo-blue p-1.5 text-black">
                        <User size={20} />
                    </div>
                )}
              </div>
            </div>
          ))}
          {isLoading && (
              <div className="flex justify-start w-full">
                  <div className="bg-white border-2 border-black p-4 shadow-neo-sm flex items-center gap-2 rounded-tr-2xl rounded-br-2xl">
                      <div className="animate-bounce bg-neo-pink h-3 w-3 border border-black rounded-full"></div>
                      <div className="animate-bounce bg-neo-yellow h-3 w-3 border border-black rounded-full delay-75"></div>
                      <div className="animate-bounce bg-neo-blue h-3 w-3 border border-black rounded-full delay-150"></div>
                  </div>
              </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t-3 border-black bg-white p-4 md:p-6">
          <div className="flex gap-3 relative">
            <NeoInput
              placeholder="Type your doubt here..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={isLoading}
              className="pr-14 text-lg"
            />
            <button 
                onClick={handleSend} 
                disabled={isLoading || !query.trim()} 
                className="absolute right-2 top-2 bottom-2 bg-black text-white px-4 hover:bg-neo-green hover:text-black border-2 border-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={20} />
            </button>
          </div>
          <div className="text-xs font-bold text-gray-400 mt-2 flex items-center gap-1">
             <AlertTriangle size={12} /> AI can make mistakes. Verify important formulas.
          </div>
        </div>
      </NeoCard>
    </div>
  );
};

export default AIDoubtSolver;