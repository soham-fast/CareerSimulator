import { Outlet, useLocation, useNavigate, Navigate } from "react-router";
import { Bot, User, Menu, LogOut, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export function AppLayout() {
  const { isAuthenticated, isLoading, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const isImmersive = location.pathname.includes("/simulation/");
  const [showAssistant, setShowAssistant] = useState(false);

  if (isLoading) return <div className="min-h-screen bg-yellow-400 font-mono font-black flex items-center justify-center text-4xl uppercase">Loading...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white text-black flex flex-col font-mono selection:bg-black selection:text-white">
      {!isImmersive && (
        <header className="sticky top-0 z-50 bg-lime-400 border-b-4 border-black h-20 flex items-center justify-between px-6 shadow-[0px_4px_0px_0px_rgba(0,0,0,1)]">
          <div 
            className="flex items-center gap-3 font-black text-2xl uppercase cursor-pointer tracking-widest hover:-translate-y-1 transition-transform"
            onClick={() => navigate("/dashboard")}
          >
            <div className="w-10 h-10 bg-black border-2 border-black flex items-center justify-center text-lime-400 shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]">
              <Bot size={24} />
            </div>
            <span>Career<span className="text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">AI</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-2 text-base font-black uppercase tracking-wider">
            <button onClick={() => navigate("/dashboard")} className="px-4 py-2 border-4 border-transparent hover:border-black hover:bg-white transition-colors">Dashboard</button>
            <button onClick={() => navigate("/recommendations")} className="px-4 py-2 border-4 border-transparent hover:border-black hover:bg-white transition-colors">Discover</button>
            <button onClick={() => navigate("/profile")} className="px-4 py-2 border-4 border-transparent hover:border-black hover:bg-white flex items-center gap-2 transition-colors">
              <User size={20} />
              Profile
            </button>
            <button onClick={handleLogout} className="px-4 py-2 bg-black text-white border-4 border-black hover:bg-red-500 hover:text-black hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all flex items-center gap-2 ml-4">
              <LogOut size={18} />
              Logout
            </button>
          </nav>
          <button className="md:hidden text-black border-4 border-black bg-white p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none">
            <Menu size={24} />
          </button>
        </header>
      )}

      <main className="flex-grow flex flex-col relative overflow-x-hidden bg-pink-100/50">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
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
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="absolute bottom-20 right-0 w-80 bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] flex flex-col"
            >
              <div className="bg-cyan-400 border-b-4 border-black text-black p-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-black uppercase tracking-widest text-lg">
                  <Bot size={24} />
                  AI Mentor
                </div>
                <button onClick={() => setShowAssistant(false)} className="bg-white border-2 border-black p-1 hover:bg-black hover:text-white transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="p-4 h-64 overflow-y-auto bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiNmZmYiLz48cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjY2NjIi8+PC9zdmc+')] flex flex-col gap-4">
                <div className="bg-yellow-300 border-4 border-black p-3 font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] self-start max-w-[85%] text-sm uppercase leading-relaxed transform -rotate-1">
                  Yo! I'm your AI Mentor. Let's crush this simulation! Ask me anything.
                </div>
              </div>
              <div className="p-3 bg-white border-t-4 border-black flex items-center gap-3">
                <input type="text" placeholder="ASK FOR A HINT..." className="flex-grow text-sm font-bold uppercase bg-neutral-100 border-2 border-black outline-none px-3 py-2 focus:bg-white focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all" />
                <button className="bg-black text-white font-black uppercase text-sm px-4 py-2 border-2 border-black hover:bg-lime-400 hover:text-black transition-colors">
                  Send
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAssistant(!showAssistant)}
          className="w-16 h-16 bg-pink-400 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-yellow-400 transition-colors relative"
        >
          <div className="absolute -top-2 -right-2 bg-white text-black text-xs font-black border-2 border-black px-1 transform rotate-12">1</div>
          <Bot size={32} />
        </motion.button>
      </div>
    </div>
  );
}
