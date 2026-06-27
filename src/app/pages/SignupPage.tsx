import { motion } from "motion/react";
import { ArrowRight, Github, Mail, Chrome } from "lucide-react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";

export function SignupPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate("/onboarding"); // After signup, user goes to onboarding
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Hero */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold tracking-wide">
            AI-Powered Career Simulator
          </div>
          <h1 className="text-5xl lg:text-6xl font-extrabold text-neutral-900 leading-tight">
            Discover your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">perfect career</span> before you start.
          </h1>
          <p className="text-lg text-neutral-600 max-w-lg">
            Experience real-world job scenarios, evaluate your skills, and let our AI guide you to a career you'll love.
          </p>
        </motion.div>

        {/* Right Side: Auth */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-neutral-100 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Create an account</h2>
          <p className="text-neutral-500 mb-8">Begin your career journey today.</p>
          
          <div className="space-y-4 mb-6">
            <button 
              onClick={() => { login(); navigate("/onboarding"); }}
              className="w-full flex items-center justify-center gap-3 bg-white border border-neutral-200 text-neutral-700 font-medium py-3 px-4 rounded-xl hover:bg-neutral-50 transition-colors"
            >
              <Chrome size={20} className="text-red-500" />
              Sign up with Google
            </button>
            <button 
              onClick={() => { login(); navigate("/onboarding"); }}
              className="w-full flex items-center justify-center gap-3 bg-neutral-900 text-white font-medium py-3 px-4 rounded-xl hover:bg-neutral-800 transition-colors"
            >
              <Github size={20} />
              Sign up with GitHub
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6 text-sm text-neutral-400">
            <div className="flex-1 h-px bg-neutral-200"></div>
            <span>OR EMAIL</span>
            <div className="flex-1 h-px bg-neutral-200"></div>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={18} />
                <input 
                  type="email" 
                  required
                  placeholder="you@example.com" 
                  className="w-full pl-10 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
              <input 
                type="password" 
                required
                placeholder="Create a password" 
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors group"
            >
              Create account
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-neutral-500">
            Already have an account? <Link to="/login" className="text-blue-600 hover:underline font-medium">Log in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
