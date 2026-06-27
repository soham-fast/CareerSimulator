import { Outlet, useLocation, useNavigate } from "react-router";
import { Bot, User, Menu } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isImmersive = location.pathname.includes("/simulation/");
  const [showAssistant, setShowAssistant] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col font-sans">
      {!isImmersive && (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200 h-16 flex items-center justify-between px-6">
          <div 
            className="flex items-center gap-2 font-bold text-xl cursor-pointer"
            onClick={() => navigate("/")}
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Bot size={20} />
            </div>
            <span>CareerAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
            <button onClick={() => navigate("/dashboard")} className="hover:text-blue-600 transition-colors">Dashboard</button>
            <button onClick={() => navigate("/recommendations")} className="hover:text-blue-600 transition-colors">Discover</button>
            <button onClick={() => navigate("/profile")} className="flex items-center gap-2 hover:text-blue-600 transition-colors">
              <User size={18} />
              Profile
            </button>
          </nav>
          <button className="md:hidden text-neutral-600">
            <Menu size={24} />
          </button>
        </header>
      )}

      <main className="flex-grow flex flex-col relative overflow-x-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="flex-grow flex flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating AI Assistant */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {showAssistant && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-16 right-0 w-80 bg-white rounded-2xl shadow-2xl border border-neutral-100 overflow-hidden flex flex-col"
            >
              <div className="bg-blue-600 text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-semibold">
                  <Bot size={18} />
                  AI Mentor
                </div>
                <button onClick={() => setShowAssistant(false)} className="opacity-70 hover:opacity-100">&times;</button>
              </div>
              <div className="p-4 h-64 overflow-y-auto bg-neutral-50 text-sm text-neutral-700 flex flex-col gap-3">
                <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm self-start max-w-[85%]">
                  Hi! I'm your AI Mentor. I can guide you through your career simulation and answer any questions.
                </div>
              </div>
              <div className="p-3 bg-white border-t border-neutral-100 flex items-center gap-2">
                <input type="text" placeholder="Ask for a hint..." className="flex-grow text-sm outline-none px-2 py-1" />
                <button className="text-blue-600 font-medium text-sm">Send</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAssistant(!showAssistant)}
          className="w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition-colors"
        >
          <Bot size={28} />
        </motion.button>
      </div>
    </div>
  );
}
