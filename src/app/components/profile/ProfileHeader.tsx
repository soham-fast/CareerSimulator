import { motion } from "motion/react";
import { Edit2, Share2, Download, MapPin, Mail, Phone, GraduationCap, Target, BadgeCheck } from "lucide-react";

export function ProfileHeader() {
  const completionPercentage = 92;

  return (
    <div className="bg-blue-400 border-b-4 border-black relative overflow-hidden">
      {/* Cover Image */}
      <div className="h-64 w-full bg-pink-400 border-b-4 border-black relative">
        {/* Halftone / Grid Pattern via CSS or SVG */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(#000 2px, transparent 2px)", backgroundSize: "20px 20px" }}></div>
        <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-8xl font-black text-black opacity-10 tracking-widest uppercase transform -rotate-2">
          USER PROFILE
        </h1>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-blue-400">
        <div className="relative -mt-20 sm:-mt-24 pb-12 flex flex-col sm:flex-row gap-8 items-start">
          
          {/* Avatar & Completion Ring */}
          <div className="relative shrink-0 z-10 flex flex-col items-center gap-4">
            <div className="w-40 h-40 sm:w-48 sm:h-48 border-4 border-black bg-yellow-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative group overflow-hidden">
              <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=256&h=256" alt="Profile" className="w-full h-full object-cover grayscale contrast-150 mix-blend-multiply" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                <span className="text-white font-black uppercase tracking-widest text-lg bg-black px-3 py-1 border-2 border-white transform rotate-3">
                  <Edit2 size={20} className="inline mr-2" />
                  EDIT
                </span>
              </div>
            </div>
            
            <div className="bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] px-4 py-2 flex items-center gap-2 transform -rotate-2">
              <span className="font-black text-sm uppercase">Completion</span>
              <span className="bg-black text-lime-400 font-black px-2 py-0.5">{completionPercentage}%</span>
            </div>
          </div>

          {/* Profile Details */}
          <div className="flex-grow pt-4 sm:pt-28 w-full flex flex-col sm:flex-row justify-between items-start sm:items-end gap-8">
            <div className="space-y-4">
              <div className="bg-white inline-block border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4 transform rotate-1">
                <h1 className="text-4xl sm:text-5xl font-black text-black flex items-center gap-3 uppercase">
                  John Doe
                  <BadgeCheck className="text-blue-600 bg-yellow-300 rounded-full" size={36} />
                </h1>
                <p className="text-xl font-bold text-pink-600 bg-black inline-block px-2 mt-2">@johndoe_ai</p>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm mt-4">
                <div className="flex items-center gap-2 bg-lime-400 text-black px-3 py-2 border-4 border-black font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] uppercase">
                  <Target size={18} /> AI Match: Swe
                </div>
                <div className="flex items-center gap-2 bg-white px-3 py-2 border-4 border-black font-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] uppercase">
                  <GraduationCap size={18} /> B.S. CS, Stanford
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-base font-bold bg-white/80 p-3 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-2">
                <div className="flex items-center gap-2"><MapPin size={18} /> SF, CA</div>
                <div className="flex items-center gap-2"><Mail size={18} /> john@example.com</div>
                <div className="flex items-center gap-2"><Phone size={18} /> +1 555-1234</div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <button className="flex-1 sm:flex-none items-center justify-center gap-2 px-6 py-3 bg-yellow-400 border-4 border-black text-black font-black uppercase hover:bg-black hover:text-yellow-400 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] flex">
                <Edit2 size={18} /> Edit
              </button>
              <button className="flex-1 sm:flex-none items-center justify-center gap-2 px-6 py-3 bg-white border-4 border-black text-black font-black uppercase hover:bg-pink-400 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] flex">
                <Share2 size={18} /> Share
              </button>
              <button className="flex-1 sm:flex-none items-center justify-center gap-2 px-6 py-3 bg-white border-4 border-black text-black font-black uppercase hover:bg-lime-400 transition-all shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px] flex">
                <Download size={18} /> CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
