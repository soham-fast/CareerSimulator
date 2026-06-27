import { motion } from "motion/react";
import { Award, Brain, Target, Zap, ChevronRight, Download, Share2 } from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { useNavigate, useParams } from "react-router";

const data = [
  { subject: 'Problem Solving', A: 90, fullMark: 100 },
  { subject: 'Decision Quality', A: 85, fullMark: 100 },
  { subject: 'Critical Thinking', A: 88, fullMark: 100 },
  { subject: 'Communication', A: 75, fullMark: 100 },
  { subject: 'Time Management', A: 82, fullMark: 100 },
  { subject: 'Technical Skills', A: 95, fullMark: 100 },
];

export function EvaluationPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="flex-grow bg-neutral-50 py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">
              Simulation Complete
            </div>
            <h1 className="text-4xl font-extrabold text-neutral-900">Performance Evaluation</h1>
            <p className="text-neutral-600 mt-2 text-lg">Here's how you performed as a Software Engineer.</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-neutral-700 font-medium hover:bg-neutral-50">
              <Share2 size={18} /> Share
            </button>
            <button 
              onClick={() => navigate(`/report/${id}`)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 shadow-lg shadow-blue-600/20"
            >
              <Download size={18} /> Full Report
            </button>
          </div>
        </div>

        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200 col-span-1 md:col-span-2 flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-1">Overall Score</div>
              <div className="text-5xl font-black text-neutral-900">88<span className="text-2xl text-neutral-400">/100</span></div>
              <div className="text-sm text-green-600 font-medium mt-2 flex items-center gap-1">
                <Target size={14} /> Exceptional Fit
              </div>
            </div>
            <div className="w-24 h-24 relative">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="48" cy="48" r="40" fill="none" stroke="#f5f5f5" strokeWidth="8" />
                <circle cx="48" cy="48" r="40" fill="none" stroke="#2563eb" strokeWidth="8" strokeDasharray="251" strokeDashoffset={251 - (251 * 88) / 100} className="transition-all duration-1000 ease-out" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center font-bold text-xl text-neutral-900">A-</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-indigo-500 to-blue-600 p-6 rounded-2xl shadow-lg text-white">
            <Award className="mb-4 opacity-80" size={28} />
            <div className="text-3xl font-bold mb-1">+450 XP</div>
            <div className="text-blue-100 text-sm">Earned in this session</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
            <Brain className="mb-4 text-purple-500" size={28} />
            <div className="text-xl font-bold text-neutral-900 mb-1">Level 4</div>
            <div className="text-neutral-500 text-sm">Apprentice Engineer</div>
            <div className="w-full h-2 bg-neutral-100 rounded-full mt-4 overflow-hidden">
              <div className="h-full bg-purple-500 w-3/4"></div>
            </div>
          </motion.div>
        </div>

        {/* Radar & Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
            <h3 className="text-lg font-bold text-neutral-900 mb-6">Skill Analysis</h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                  <PolarGrid stroke="#e5e5e5" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#737373', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Score" dataKey="A" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.4} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <Zap className="text-yellow-500" /> Top Strengths
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-neutral-600">
                  <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5"><CheckIcon /></div>
                  <div>
                    <span className="font-semibold text-neutral-900 block">Technical Execution</span>
                    You quickly identified the missing environment variable issue.
                  </div>
                </li>
                <li className="flex items-start gap-3 text-neutral-600">
                  <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0 mt-0.5"><CheckIcon /></div>
                  <div>
                    <span className="font-semibold text-neutral-900 block">Logical Deduction</span>
                    Excellent elimination of irrelevant log errors.
                  </div>
                </li>
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h3 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <Target className="text-red-500" /> Areas for Growth
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-neutral-600">
                  <div className="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 mt-0.5"><CrossIcon /></div>
                  <div>
                    <span className="font-semibold text-neutral-900 block">Communication</span>
                    You should notify stakeholders before deploying hotfixes.
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="flex justify-end pt-4 border-t border-neutral-200">
          <button 
            onClick={() => navigate(`/roadmap/${id}`)}
            className="flex items-center gap-2 bg-neutral-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-neutral-800 transition-colors"
          >
            Generate Learning Roadmap <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
}

function CrossIcon() {
  return <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
}
