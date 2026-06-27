import { motion } from "motion/react";
import { Award, Brain, Target, Zap, Clock, Play, FileText, ChevronRight, Bookmark, BookOpen } from "lucide-react";
import { useNavigate } from "react-router";

export function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="flex-grow bg-neutral-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header Profile Section */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-neutral-200 flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg shrink-0">
            JD
          </div>
          <div className="flex-grow text-center md:text-left">
            <h1 className="text-3xl font-extrabold text-neutral-900">Welcome back, John!</h1>
            <p className="text-neutral-500 mt-1">You're making great progress towards becoming a Software Engineer.</p>
          </div>
          <div className="flex gap-4">
            <div className="text-center px-6 py-3 bg-neutral-50 rounded-2xl border border-neutral-100">
              <div className="text-2xl font-black text-blue-600">Level 4</div>
              <div className="text-xs font-semibold text-neutral-500 uppercase">Apprentice</div>
            </div>
            <div className="text-center px-6 py-3 bg-neutral-50 rounded-2xl border border-neutral-100">
              <div className="text-2xl font-black text-yellow-500">1,250</div>
              <div className="text-xs font-semibold text-neutral-500 uppercase">Total XP</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Active Roadmap */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
                  <Target className="text-blue-600" /> Current Goal
                </h2>
                <button 
                  onClick={() => navigate("/roadmap/se")}
                  className="text-sm font-medium text-blue-600 hover:underline"
                >
                  View Full Roadmap
                </button>
              </div>
              <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50">
                <div className="flex justify-between mb-2">
                  <div className="font-semibold text-neutral-900">Software Engineering Foundations</div>
                  <div className="text-sm text-neutral-500">15% Complete</div>
                </div>
                <div className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden mb-4">
                  <div className="h-full bg-blue-600 w-[15%]"></div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-neutral-600">Next Up: Master JavaScript/TypeScript</span>
                  <button className="flex items-center gap-1 text-blue-600 font-medium hover:text-blue-700">
                    Resume Learning <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Recent Simulations */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-neutral-900 flex items-center gap-2">
                  <Play className="text-purple-600" /> Recent Simulations
                </h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-neutral-100 rounded-xl hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                      <Zap size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-neutral-900">Tech Startup Launch</div>
                      <div className="text-sm text-neutral-500">Software Engineer • 88/100 Score</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => navigate("/report/se")}
                    className="px-4 py-2 text-sm font-medium border border-neutral-200 rounded-lg hover:bg-neutral-100"
                  >
                    View Report
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 border border-neutral-100 rounded-xl hover:bg-neutral-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <div className="font-bold text-neutral-900">Product Roadmapping</div>
                      <div className="text-sm text-neutral-500">Product Manager • 92/100 Score</div>
                    </div>
                  </div>
                  <button className="px-4 py-2 text-sm font-medium border border-neutral-200 rounded-lg hover:bg-neutral-100">
                    View Report
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Quick Actions */}
            <div className="bg-neutral-900 text-white p-6 rounded-2xl shadow-sm">
              <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button 
                  onClick={() => navigate("/recommendations")}
                  className="w-full flex items-center justify-between p-3 bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors"
                >
                  <span className="font-medium text-sm">Discover New Careers</span>
                  <ChevronRight size={16} className="text-neutral-400" />
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors">
                  <span className="font-medium text-sm">Practice Interview</span>
                  <ChevronRight size={16} className="text-neutral-400" />
                </button>
                <button className="w-full flex items-center justify-between p-3 bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors">
                  <span className="font-medium text-sm">Update Profile</span>
                  <ChevronRight size={16} className="text-neutral-400" />
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h2 className="text-lg font-bold text-neutral-900 mb-4">Career Readiness</h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-neutral-700">Resume Score</span>
                    <span className="text-blue-600 font-bold">78%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[78%]"></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-neutral-700">Interview Readiness</span>
                    <span className="text-yellow-600 font-bold">45%</span>
                  </div>
                  <div className="h-2 w-full bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500 w-[45%]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Saved Careers */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-200">
              <h2 className="text-lg font-bold text-neutral-900 mb-4 flex items-center gap-2">
                <Bookmark size={18} className="text-blue-600" /> Saved Careers
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm p-2 hover:bg-neutral-50 rounded-lg cursor-pointer">
                  <span className="font-medium text-neutral-800">Data Scientist</span>
                  <span className="text-green-600 font-bold">82% Match</span>
                </div>
                <div className="flex justify-between items-center text-sm p-2 hover:bg-neutral-50 rounded-lg cursor-pointer">
                  <span className="font-medium text-neutral-800">UX/UI Designer</span>
                  <span className="text-green-600 font-bold">75% Match</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
