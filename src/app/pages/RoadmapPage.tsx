import { motion } from "motion/react";
import { BookOpen, Video, Code, Trophy, ChevronRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router";

export function RoadmapPage() {
  const navigate = useNavigate();

  return (
    <div className="flex-grow bg-neutral-50 py-12 px-6">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-neutral-900">Your Learning Roadmap</h1>
            <p className="text-neutral-600 mt-2 text-lg">A personalized step-by-step guide to becoming a Software Engineer.</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold text-neutral-500 uppercase tracking-wider mb-1">Estimated Time</div>
            <div className="text-2xl font-bold text-blue-600">6 Months</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Timeline */}
          <div className="md:col-span-2 space-y-6">
            {[
              {
                phase: "Month 1-2: Foundations",
                status: "current",
                progress: 15,
                items: ["Master JavaScript/TypeScript", "Understand Data Structures & Algorithms", "Build 3 CLI applications"]
              },
              {
                phase: "Month 3-4: Frontend Mastery",
                status: "upcoming",
                progress: 0,
                items: ["React.js & Hooks in depth", "State Management (Redux/Zustand)", "Build a complex E-commerce UI"]
              },
              {
                phase: "Month 5-6: Backend & Fullstack",
                status: "upcoming",
                progress: 0,
                items: ["Node.js & Express APIs", "PostgreSQL & Database Design", "Deploy full-stack app on AWS/Vercel"]
              }
            ].map((phase, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-neutral-900">{phase.phase}</h3>
                  {phase.status === 'current' ? (
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">IN PROGRESS</span>
                  ) : (
                    <span className="px-3 py-1 bg-neutral-100 text-neutral-500 text-xs font-bold rounded-full">UPCOMING</span>
                  )}
                </div>
                
                {phase.status === 'current' && (
                  <div className="mb-6">
                    <div className="flex justify-between text-xs text-neutral-500 mb-1">
                      <span>Phase Progress</span>
                      <span>{phase.progress}%</span>
                    </div>
                    <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${phase.progress}%` }} className="h-full bg-blue-600" />
                    </div>
                  </div>
                )}

                <ul className="space-y-3">
                  {phase.items.map((item, j) => (
                    <li key={j} className="flex gap-3 items-start">
                      {phase.status === 'current' && j === 0 ? (
                        <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={18} />
                      ) : (
                        <div className="w-4 h-4 rounded-full border-2 border-neutral-300 shrink-0 mt-1" />
                      )}
                      <span className={`text-sm ${phase.status === 'current' && j === 0 ? 'text-neutral-500 line-through' : 'text-neutral-700'}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Sidebar Resources */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <Video size={18} className="text-red-500" /> Recommended Courses
              </h3>
              <div className="space-y-4">
                <a href="#" className="block group">
                  <div className="text-sm font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">Epic React by Kent C. Dodds</div>
                  <div className="text-xs text-neutral-500">Comprehensive React fundamentals</div>
                </a>
                <a href="#" className="block group">
                  <div className="text-sm font-semibold text-neutral-900 group-hover:text-blue-600 transition-colors">CS50's Web Programming</div>
                  <div className="text-xs text-neutral-500">Harvard University via edX</div>
                </a>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <BookOpen size={18} className="text-green-500" /> Essential Books
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="text-sm font-semibold text-neutral-900">Clean Code</div>
                  <div className="text-xs text-neutral-500">Robert C. Martin</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-neutral-900">Designing Data-Intensive Applications</div>
                  <div className="text-xs text-neutral-500">Martin Kleppmann</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <Code size={18} className="text-purple-500" /> Practice
              </h3>
              <div className="text-sm text-neutral-700 mb-4">
                Complete 2 LeetCode easy/medium problems per day.
              </div>
              <button className="w-full py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-medium rounded-lg transition-colors">
                View Daily Challenges
              </button>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex justify-end pt-8">
          <button 
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Go to Dashboard <ChevronRight size={20} />
          </button>
        </div>

      </div>
    </div>
  );
}
