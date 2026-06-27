import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { useNavigate, Link } from "react-router";

export function ForgotPasswordPage() {
  const navigate = useNavigate();

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/login"); // Mock redirect back to login
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-md w-full">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-neutral-100 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Reset Password</h2>
          <p className="text-neutral-500 mb-8">Enter your email and we'll send you instructions to reset your password.</p>

          <form onSubmit={handleReset} className="space-y-4">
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
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors group"
            >
              Send Reset Link
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-neutral-500">
            Remembered your password? <Link to="/login" className="text-blue-600 hover:underline font-medium">Log in here</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
