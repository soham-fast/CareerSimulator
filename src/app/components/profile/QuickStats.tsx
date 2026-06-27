import { Target, Play, TrendingUp, FileText, Award, Zap, BrainCircuit, ShieldCheck } from "lucide-react";

export function QuickStats() {
  const stats = [
    { label: "Career Match", value: "92%", icon: Target, bg: "bg-blue-400" },
    { label: "Simulations", value: "14", icon: Play, bg: "bg-pink-400" },
    { label: "Learning", value: "68%", icon: TrendingUp, bg: "bg-lime-400" },
    { label: "Resume Score", value: "89", icon: FileText, bg: "bg-orange-400" },
    { label: "Interview Prep", value: "75%", icon: ShieldCheck, bg: "bg-red-400" },
    { label: "XP Earned", value: "4,250", icon: Zap, bg: "bg-yellow-300" },
    { label: "Level", value: "8", icon: BrainCircuit, bg: "bg-cyan-400" },
    { label: "Badges", value: "18", icon: Award, bg: "bg-purple-400" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div
          key={index}
          className={`${stat.bg} p-6 border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col gap-4 relative overflow-hidden`}
        >
          {/* Decorative lines */}
          <div className="absolute top-0 right-0 w-16 h-16 bg-black opacity-10 transform rotate-45 translate-x-8 -translate-y-8"></div>
          
          <div className="w-14 h-14 bg-white border-4 border-black flex items-center justify-center shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-3">
            <stat.icon size={28} className="text-black" />
          </div>
          <div>
            <div className="text-4xl font-black text-black tracking-tighter bg-white inline-block px-2 border-2 border-black mb-2">{stat.value}</div>
            <div className="text-sm font-black text-black uppercase tracking-widest bg-black text-white px-2 py-1 inline-block">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
