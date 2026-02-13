import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { NeoCard } from '../components/NeoComponents';
import { TrendingUp, Target, AlertCircle, Award } from 'lucide-react';

const data = [
  { name: 'Prob', score: 85 },
  { name: 'LinAlg', score: 65 },
  { name: 'Calc', score: 70 },
  { name: 'DSA', score: 90 },
  { name: 'DBMS', score: 55 },
  { name: 'ML', score: 40 },
  { name: 'AI', score: 60 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border-3 border-black p-3 shadow-neo-sm">
        <p className="font-black uppercase mb-1">{label}</p>
        <p className="text-sm font-bold text-neo-pink">Score: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const Analytics: React.FC = () => {
  return (
    <div className="space-y-8">
       <div className="border-b-3 border-black pb-6 bg-white p-6 shadow-neo-sm">
        <h1 className="text-3xl font-black uppercase tracking-tighter">Performance Analytics</h1>
        <p className="mt-1 font-bold text-gray-600">Data-driven insights into your preparation.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
          <NeoCard color="green" className="flex flex-col justify-between h-48" hoverEffect={true}>
              <div className="flex justify-between items-start">
                  <h3 className="font-black text-xl uppercase">Predicted Score</h3>
                  <div className="bg-black text-white p-2 rounded-full"><Target size={24} /></div>
              </div>
              <div>
                  <div className="flex items-baseline">
                      <span className="text-6xl font-black">58.5</span>
                      <span className="text-lg font-bold ml-2">/ 100</span>
                  </div>
                  <div className="mt-2 w-full bg-black/10 h-2 rounded-full overflow-hidden">
                      <div className="bg-black h-full w-[58%]"></div>
                  </div>
              </div>
          </NeoCard>
          
          <NeoCard color="yellow" className="flex flex-col justify-between h-48" hoverEffect={true}>
              <div className="flex justify-between items-start">
                  <h3 className="font-black text-xl uppercase">Accuracy</h3>
                  <div className="bg-black text-white p-2 rounded-full"><TrendingUp size={24} /></div>
              </div>
              <div>
                   <span className="text-6xl font-black">72%</span>
                   <span className="block text-sm font-bold mt-2 bg-white/50 w-fit px-2 py-1 border border-black rounded">+5% from last week</span>
              </div>
          </NeoCard>

          <NeoCard color="pink" className="flex flex-col justify-between h-48" hoverEffect={true}>
              <div className="flex justify-between items-start">
                  <h3 className="font-black text-xl uppercase">Weak Area</h3>
                  <div className="bg-black text-white p-2 rounded-full"><AlertCircle size={24} /></div>
              </div>
              <div>
                  <span className="text-3xl font-black leading-none block">Machine Learning</span>
                  <p className="text-sm font-bold mt-2 border-l-2 border-black pl-2">Focus on SVM Kernels & Overfitting.</p>
              </div>
          </NeoCard>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
         {/* Main Chart */}
         <NeoCard className="h-[500px] w-full p-6 bg-white md:col-span-2" hoverEffect={false}>
            <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-black uppercase">Topic Strength</h3>
                <NeoCard color="blue" className="px-3 py-1 text-xs font-bold" hoverEffect={false}>WEEKLY VIEW</NeoCard>
            </div>
            
            <ResponsiveContainer width="100%" height="85%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#000" strokeOpacity={0.1} />
                <XAxis 
                    dataKey="name" 
                    axisLine={{stroke: '#000', strokeWidth: 3}} 
                    tickLine={false} 
                    tick={{fill: '#000', fontWeight: 'bold', fontSize: 14, dy: 10}} 
                />
                <YAxis 
                    axisLine={{stroke: '#000', strokeWidth: 3}} 
                    tickLine={false} 
                    tick={{fill: '#000', fontWeight: 'bold'}} 
                />
                <Tooltip content={<CustomTooltip />} cursor={{fill: '#f4f7f4'}} />
                <Bar 
                    dataKey="score" 
                    fill="#FFDE59" 
                    stroke="#000" 
                    strokeWidth={3} 
                    activeBar={{ fill: '#FF914D' }}
                />
                </BarChart>
            </ResponsiveContainer>
         </NeoCard>

         {/* Badges / Milestones */}
         <div className="space-y-6">
             <NeoCard color="purple" className="h-full flex flex-col items-center justify-center text-center p-6">
                 <div className="bg-white border-3 border-black p-4 rounded-full mb-4 shadow-neo-sm">
                     <Award size={48} className="text-neo-purple" />
                 </div>
                 <h3 className="text-xl font-black uppercase">Consistency King</h3>
                 <p className="font-medium mt-2 mb-4">You have studied for 7 days in a row!</p>
                 <button className="bg-black text-white px-4 py-2 font-bold text-sm border-2 border-white shadow-lg hover:scale-105 transition-transform">Claim XP</button>
             </NeoCard>
         </div>
      </div>
    </div>
  );
};

export default Analytics;