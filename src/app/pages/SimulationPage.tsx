import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { 
  CheckCircle2, Clock, Mail, MessageSquare, FileText, AlertCircle, 
  Bot, Award, ChevronRight, Zap, Target
} from "lucide-react";

export function SimulationPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState("email");
  const [xp, setXp] = useState(0);
  const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 mins
  const [currentStep, setCurrentStep] = useState(0);

  // Format time
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleDecision = (points: number) => {
    setXp(prev => prev + points);
    if (currentStep < 2) {
      setCurrentStep(curr => curr + 1);
    } else {
      navigate(`/evaluation/${id}`);
    }
  };

  const tasks = [
    { title: "Review Client Requirements", completed: currentStep > 0 },
    { title: "Debug Authentication Issue", completed: currentStep > 1 },
    { title: "Submit Architecture Proposal", completed: currentStep > 2 },
  ];

  return (
    <div className="h-screen w-full bg-neutral-900 text-neutral-300 flex flex-col font-sans overflow-hidden">
      {/* Top Bar */}
      <header className="h-14 bg-neutral-950 border-b border-neutral-800 flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-white font-bold">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-xs">Sim</div>
            Career Simulator
          </div>
          <div className="h-4 w-px bg-neutral-700"></div>
          <span className="text-sm font-medium text-neutral-400">Scenario: Tech Startup Launch</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-neutral-900 px-3 py-1.5 rounded-lg border border-neutral-800 text-sm">
            <Award className="text-yellow-500" size={16} />
            <span className="font-bold text-white">{xp} XP</span>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm font-mono
            ${timeLeft < 300 ? 'bg-red-950 border-red-900 text-red-500' : 'bg-neutral-900 border-neutral-800 text-neutral-300'}`}>
            <Clock size={16} />
            {minutes}:{seconds.toString().padStart(2, '0')}
          </div>
          <button 
            onClick={() => navigate(`/evaluation/${id}`)}
            className="text-xs bg-neutral-800 hover:bg-neutral-700 text-white px-3 py-1.5 rounded transition-colors"
          >
            End Simulation
          </button>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-grow flex overflow-hidden">
        
        {/* Left Panel - Objectives */}
        <aside className="w-64 bg-neutral-900 border-r border-neutral-800 flex flex-col shrink-0">
          <div className="p-4 border-b border-neutral-800">
            <h2 className="text-sm font-bold text-white flex items-center gap-2 uppercase tracking-wider">
              <Target size={14} className="text-blue-500" /> Missions
            </h2>
          </div>
          <div className="p-4 flex-grow overflow-y-auto space-y-4">
            {tasks.map((task, i) => (
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl border ${task.completed ? 'bg-green-950/30 border-green-900/50' : i === currentStep ? 'bg-blue-950/30 border-blue-900/50' : 'bg-neutral-900 border-neutral-800'}`}>
                {task.completed ? (
                  <CheckCircle2 className="text-green-500 shrink-0 mt-0.5" size={16} />
                ) : (
                  <div className={`w-4 h-4 rounded-full border-2 shrink-0 mt-0.5 ${i === currentStep ? 'border-blue-500' : 'border-neutral-600'}`} />
                )}
                <div className={`text-sm ${task.completed ? 'text-neutral-500 line-through' : i === currentStep ? 'text-white font-medium' : 'text-neutral-400'}`}>
                  {task.title}
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-neutral-800">
            <div className="text-xs text-neutral-500 mb-2">Overall Progress</div>
            <div className="h-2 bg-neutral-800 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / tasks.length) * 100}%` }}
              />
            </div>
          </div>
        </aside>

        {/* Center Panel - Workspace */}
        <main className="flex-grow bg-[#1a1a1a] flex flex-col relative">
          {/* Workspace Tabs */}
          <div className="flex bg-neutral-900 border-b border-neutral-800 px-2 shrink-0">
            {[
              { id: 'email', icon: Mail, label: 'Email Client' },
              { id: 'chat', icon: MessageSquare, label: 'Team Chat' },
              { id: 'code', icon: FileText, label: 'Editor' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors
                  ${activeTab === tab.id ? 'border-blue-500 text-white bg-[#1a1a1a]' : 'border-transparent text-neutral-500 hover:text-neutral-300 hover:bg-neutral-800/50'}`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Interactive Area */}
          <div className="flex-grow overflow-y-auto p-6 relative">
            <AnimatePresence mode="wait">
              {activeTab === 'email' && (
                <motion.div 
                  key="email"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-white text-neutral-900 rounded-lg shadow-2xl max-w-3xl mx-auto overflow-hidden"
                >
                  <div className="border-b border-neutral-200 p-4 bg-neutral-50">
                    <div className="text-sm text-neutral-500 mb-1">From: Sarah (Product Manager)</div>
                    <h3 className="text-lg font-bold">URGENT: Auth Bug in Production</h3>
                  </div>
                  <div className="p-6 text-sm leading-relaxed space-y-4">
                    <p>Hi team,</p>
                    <p>We are seeing reports that users can't log in using GitHub. It's throwing a 500 error on the callback route. We are launching on Product Hunt in 2 hours!</p>
                    <p>Can you look into this immediately and propose a fix?</p>
                    <p>Best,<br/>Sarah</p>
                  </div>
                </motion.div>
              )}
              {activeTab === 'chat' && (
                <motion.div 
                  key="chat"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-neutral-900 rounded-lg border border-neutral-800 max-w-3xl mx-auto h-[500px] flex flex-col"
                >
                  <div className="p-4 border-b border-neutral-800 font-bold text-white"># incident-auth</div>
                  <div className="flex-grow p-4 space-y-4 overflow-y-auto">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded bg-purple-600 flex items-center justify-center font-bold text-white text-xs">D</div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-bold text-neutral-200 text-sm">DevOps Dan</span>
                          <span className="text-xs text-neutral-500">10:02 AM</span>
                        </div>
                        <div className="text-sm text-neutral-400 mt-1">Logs show the OAuth token is missing in the payload. Did someone change the env variables?</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Decision Bottom Bar */}
          <div className="bg-neutral-900 border-t border-neutral-800 p-4 shrink-0 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
            <h4 className="text-sm font-bold text-white mb-3">Your Action:</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button onClick={() => handleDecision(10)} className="bg-neutral-800 hover:bg-neutral-700 text-left p-3 rounded-lg border border-neutral-700 transition-colors group">
                <div className="text-sm font-medium text-white group-hover:text-blue-400">Check Env Variables</div>
                <div className="text-xs text-neutral-500 mt-1">Investigate DevOps Dan's lead</div>
              </button>
              <button onClick={() => handleDecision(5)} className="bg-neutral-800 hover:bg-neutral-700 text-left p-3 rounded-lg border border-neutral-700 transition-colors group">
                <div className="text-sm font-medium text-white group-hover:text-blue-400">Rollback Deploy</div>
                <div className="text-xs text-neutral-500 mt-1">Revert to the last stable version immediately</div>
              </button>
              <button onClick={() => handleDecision(15)} className="bg-neutral-800 hover:bg-neutral-700 text-left p-3 rounded-lg border border-neutral-700 transition-colors group">
                <div className="text-sm font-medium text-white group-hover:text-blue-400">Reply to Email</div>
                <div className="text-xs text-neutral-500 mt-1">Ask for more details before acting</div>
              </button>
            </div>
          </div>
        </main>

        {/* Right Panel - AI Mentor */}
        <aside className="w-72 bg-neutral-900 border-l border-neutral-800 flex flex-col shrink-0">
          <div className="p-4 border-b border-neutral-800 bg-blue-900/20">
            <h2 className="text-sm font-bold text-blue-400 flex items-center gap-2">
              <Bot size={16} /> AI Mentor
            </h2>
          </div>
          <div className="flex-grow p-4 overflow-y-auto space-y-4">
            <div className="bg-neutral-800 rounded-lg p-3 text-sm">
              <span className="font-bold text-blue-400 block mb-1">Observation</span>
              You have a critical issue. Communication is just as important as fixing the code. What's the best first step to ensure everyone is aligned?
            </div>
            
            {currentStep > 0 && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-900/30 border border-green-900/50 rounded-lg p-3 text-sm"
              >
                <span className="font-bold text-green-400 block mb-1">+10 XP</span>
                Good choice checking the variables first before making drastic changes.
              </motion.div>
            )}
          </div>
          <div className="p-4 border-t border-neutral-800">
            <button className="w-full flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-white font-medium py-2 rounded-lg transition-colors text-sm">
              <AlertCircle size={14} /> Request Hint (-5 XP)
            </button>
          </div>
        </aside>

      </div>
    </div>
  );
}
