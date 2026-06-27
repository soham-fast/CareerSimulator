import { motion } from "motion/react";
import { ArrowRight, Github, Mail, Chrome } from "lucide-react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate("/dashboard");
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-pink-400 p-6 font-mono selection:bg-black selection:text-white min-h-screen">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: "linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)", backgroundSize: "40px 40px", backgroundPosition: "0 0, 20px 20px" }}></div>
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left Side: Hero */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <div className="inline-block px-4 py-2 bg-yellow-400 border-4 border-black text-black text-sm font-black uppercase tracking-widest shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-2">
            Welcome Back
          </div>
          <h1 className="text-6xl lg:text-7xl font-black text-black leading-none uppercase tracking-tighter drop-shadow-[4px_4px_0px_rgba(255,255,255,1)]">
            Continue your <span className="bg-lime-400 px-2 inline-block transform -rotate-2 text-black drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">career</span> journey.
          </h1>
          <p className="text-xl text-black font-bold max-w-lg bg-white p-4 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transform rotate-1">
            Pick up where you left off, check your simulation reports, and discover new paths.
          </p>
        </motion.div>

        {/* Right Side: Auth */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative transform -rotate-1"
        >
          <h2 className="text-4xl font-black text-black mb-2 uppercase bg-cyan-400 inline-block px-2 border-2 border-black">Log in</h2>
          <p className="text-black font-bold mb-8 uppercase tracking-widest">Access your CareerAI account.</p>
          
          <div className="space-y-4 mb-8">
            <button 
              onClick={() => { login(); navigate("/dashboard"); }}
              className="w-full flex items-center justify-center gap-3 bg-white border-4 border-black text-black font-black uppercase py-4 px-4 hover:bg-yellow-400 transition-colors shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px]"
            >
              <Chrome size={24} className="text-black" />
              Log in with Google
            </button>
            <button 
              onClick={() => { login(); navigate("/dashboard"); }}
              className="w-full flex items-center justify-center gap-3 bg-black border-4 border-black text-white font-black uppercase py-4 px-4 hover:text-cyan-400 transition-colors shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px]"
            >
              <Github size={24} />
              Log in with GitHub
            </button>
          </div>

          <div className="flex items-center gap-4 mb-8 text-sm text-black font-black uppercase">
            <div className="flex-1 h-1 bg-black"></div>
            <span>OR EMAIL</span>
            <div className="flex-1 h-1 bg-black"></div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-black uppercase text-black mb-2 bg-pink-400 px-2 py-1 inline-block border-2 border-black">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-black" size={24} />
                <input 
                  type="email" 
                  required
                  placeholder="you@example.com" 
                  className="w-full pl-12 pr-4 py-4 bg-white border-4 border-black text-black font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-pink-100 outline-none transition-all placeholder-neutral-400"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-end mb-2">
                <label className="block text-sm font-black uppercase text-black bg-lime-400 px-2 py-1 inline-block border-2 border-black">Password</label>
                <Link to="/forgot-password" className="text-xs font-black text-black uppercase underline decoration-2 hover:bg-black hover:text-white px-1">Forgot?</Link>
              </div>
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                className="w-full px-4 py-4 bg-white border-4 border-black text-black font-bold text-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:bg-pink-100 outline-none transition-all placeholder-neutral-400"
              />
            </div>
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-yellow-400 border-4 border-black text-black font-black uppercase text-xl py-4 px-4 hover:bg-black hover:text-white transition-colors shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] group mt-4"
            >
              Log in
              <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-bold text-black uppercase tracking-widest bg-white p-2 border-2 border-black">
            Don't have an account? <Link to="/signup" className="text-blue-600 hover:text-cyan-600 underline decoration-2 underline-offset-4 font-black">Sign up</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
