import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Search, SlidersHorizontal, Sparkles, TrendingUp, Briefcase, GraduationCap, Clock } from "lucide-react";
import { useNavigate } from "react-router";

const MOCK_CAREERS = [
  { id: "se", title: "Software Engineer", match: 94, salary: "$120k", growth: "+22%", balance: "Good", difficulty: "Hard" },
  { id: "pm", title: "Product Manager", match: 88, salary: "$130k", growth: "+10%", balance: "Medium", difficulty: "Medium" },
  { id: "ds", title: "Data Scientist", match: 82, salary: "$125k", growth: "+31%", balance: "Good", difficulty: "Hard" },
  { id: "ui", title: "UX/UI Designer", match: 75, salary: "$105k", growth: "+15%", balance: "Excellent", difficulty: "Medium" },
];

export function RecommendationsPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center bg-neutral-50 p-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="relative w-32 h-32 mb-8"
        >
          <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center text-blue-600">
            <Sparkles size={40} />
          </div>
        </motion.div>
        <h2 className="text-2xl font-bold text-neutral-900 mb-2">Analyzing your profile...</h2>
        <p className="text-neutral-500 max-w-md text-center">
          Our AI is evaluating your skills, traits, and goals against 5,000+ career paths to find your perfect match.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-grow p-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-3">
              <Sparkles className="text-blue-600" /> AI Career Matches
            </h1>
            <p className="text-neutral-600 mt-1">Based on your profile, here are the careers you are most likely to thrive in.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
              <input type="text" placeholder="Search careers..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button className="p-2 border border-neutral-200 rounded-lg bg-white text-neutral-600 hover:bg-neutral-50">
              <SlidersHorizontal size={20} />
            </button>
          </div>
        </div>

        {/* Matches Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
          {MOCK_CAREERS.map((career, i) => (
            <motion.div 
              key={career.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-200 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-neutral-900">{career.title}</h3>
                  <div className="flex items-center gap-2 mt-1 text-sm text-neutral-500">
                    <span className="flex items-center gap-1"><Briefcase size={14} /> Tech</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><GraduationCap size={14} /> {career.difficulty}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-2xl font-black text-green-600">{career.match}%</div>
                  <div className="text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full mt-1">Match Score</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-100">
                  <div className="text-xs text-neutral-500 mb-1">Avg. Salary</div>
                  <div className="font-semibold text-neutral-900">{career.salary}</div>
                </div>
                <div className="bg-neutral-50 p-3 rounded-xl border border-neutral-100">
                  <div className="text-xs text-neutral-500 mb-1">Growth Rate</div>
                  <div className="font-semibold text-neutral-900 flex items-center gap-1">
                    <TrendingUp size={14} className="text-blue-600" /> {career.growth}
                  </div>
                </div>
              </div>

              <div className="mb-6 flex-grow">
                <h4 className="text-sm font-semibold text-neutral-900 mb-2">Why it matches you:</h4>
                <ul className="text-sm text-neutral-600 space-y-1.5 list-disc list-inside">
                  <li>Strong alignment with your problem-solving skills.</li>
                  <li>Meets your preferred salary range of $120k+.</li>
                  <li>Remote work style preference is highly supported.</li>
                </ul>
              </div>

              <div className="flex gap-3 mt-auto">
                <button className="flex-1 py-2.5 rounded-xl border border-neutral-200 text-neutral-700 font-medium hover:bg-neutral-50 transition-colors">
                  Compare
                </button>
                <button 
                  onClick={() => navigate(`/career/${career.id}`)}
                  className="flex-[2] py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
                >
                  View Details & Simulate
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
