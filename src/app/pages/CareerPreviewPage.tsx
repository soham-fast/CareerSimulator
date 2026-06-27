import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Clock, Target, Zap, Play, Briefcase, GraduationCap, Building } from "lucide-react";
import { motion } from "motion/react";

export function CareerPreviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock details based on ID
  const title = id === "pm" ? "Product Manager" : id === "ds" ? "Data Scientist" : id === "ui" ? "UX/UI Designer" : "Software Engineer";

  return (
    <div className="flex-grow bg-white">
      {/* Hero Banner */}
      <div className="bg-neutral-900 text-white py-16 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors mb-6 text-sm"
          >
            <ArrowLeft size={16} /> Back to Matches
          </button>
          <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold mb-4 border border-green-500/30">
            <Target size={14} /> 94% Match
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{title}</h1>
          <p className="text-neutral-300 text-lg max-w-2xl">
            Design, build, and maintain complex software systems. Solve logic problems and collaborate with cross-functional teams to deliver scalable digital products.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
        {/* Left Column: Details */}
        <div className="md:col-span-2 space-y-10">
          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Daily Responsibilities</h2>
            <ul className="space-y-3">
              {[
                "Write clean, maintainable, and efficient code.",
                "Review code submitted by other engineers on the team.",
                "Participate in daily stand-ups and sprint planning.",
                "Debug production issues and optimize application performance.",
                "Collaborate with Product and Design teams to define feature requirements."
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-neutral-600">
                  <Zap className="text-blue-500 flex-shrink-0 mt-0.5" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {["Problem Solving", "System Design", "JavaScript/TypeScript", "React", "Python", "Communication", "Git", "Agile"].map((skill, i) => (
                <span key={i} className="bg-neutral-100 text-neutral-700 px-3 py-1.5 rounded-lg text-sm font-medium border border-neutral-200">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">Future Scope & Growth</h2>
            <p className="text-neutral-600 leading-relaxed">
              The demand for {title.toLowerCase()}s is projected to grow 22% over the next decade, much faster than average. 
              With the rise of AI and cloud computing, specialization in these areas will lead to significant career acceleration and salary bumps.
            </p>
          </section>
        </div>

        {/* Right Column: Simulation CTA Card */}
        <div>
          <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-xl sticky top-24">
            <h3 className="text-lg font-bold text-neutral-900 mb-4">Simulation Overview</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex items-center gap-3 text-neutral-600">
                <Clock className="text-blue-500" size={20} />
                <div>
                  <div className="text-sm font-medium text-neutral-900">Expected Time</div>
                  <div className="text-xs">15 - 20 minutes</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-neutral-600">
                <Target className="text-red-500" size={20} />
                <div>
                  <div className="text-sm font-medium text-neutral-900">Difficulty</div>
                  <div className="text-xs">Intermediate</div>
                </div>
              </div>
              <div className="flex items-center gap-3 text-neutral-600">
                <Building className="text-purple-500" size={20} />
                <div>
                  <div className="text-sm font-medium text-neutral-900">Scenario</div>
                  <div className="text-xs">Tech Startup Launch</div>
                </div>
              </div>
            </div>

            <hr className="border-neutral-100 mb-6" />
            
            <div className="text-sm text-neutral-500 mb-6 text-center">
              Experience a day in the life of a {title}. You'll face real workplace scenarios, make critical decisions, and get evaluated by AI.
            </div>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(`/simulation/${id}`)}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-colors"
            >
              <Play size={18} fill="currentColor" />
              Start Simulation
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}
