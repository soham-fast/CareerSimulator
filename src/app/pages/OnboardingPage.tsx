import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft, Check, Sparkles } from "lucide-react";
import { useNavigate } from "react-router";

const STEPS = [
  { id: "personal", title: "Personal Details" },
  { id: "education", title: "Education" },
  { id: "skills", title: "Skills & Traits" },
  { id: "goals", title: "Career Goals" }
];

export function OnboardingPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(curr => curr + 1);
    } else {
      navigate("/recommendations");
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(curr => curr - 1);
    }
  };

  return (
    <div className="flex-grow bg-white flex flex-col items-center py-12 px-6">
      <div className="max-w-2xl w-full">
        {/* Progress Header */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-4">
            {STEPS.map((step, idx) => {
              const isActive = idx === currentStep;
              const isPast = idx < currentStep;
              return (
                <div key={step.id} className="flex flex-col items-center relative z-10 w-full">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300
                    ${isActive ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 
                      isPast ? 'bg-blue-600 text-white' : 'bg-neutral-100 text-neutral-400'}`}>
                    {isPast ? <Check size={16} /> : idx + 1}
                  </div>
                  <span className={`mt-2 text-xs font-medium hidden sm:block ${isActive ? 'text-blue-600' : isPast ? 'text-neutral-800' : 'text-neutral-400'}`}>
                    {step.title}
                  </span>
                </div>
              );
            })}
            {/* Connecting lines */}
            <div className="absolute top-4 left-[10%] right-[10%] h-0.5 bg-neutral-100 -z-10">
              <motion.div 
                className="h-full bg-blue-600"
                initial={{ width: 0 }}
                animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white border border-neutral-200 shadow-sm rounded-2xl p-8 min-h-[400px] flex flex-col relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex-grow space-y-6"
            >
              {currentStep === 0 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-neutral-900">Let's get to know you</h2>
                  <p className="text-neutral-500 pb-4">Basic information to set up your AI profile.</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium mb-1">Full Name</label>
                      <input type="text" className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Age</label>
                      <input type="number" className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="22" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Gender (Optional)</label>
                      <select className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                        <option>Prefer not to say</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Non-binary</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-neutral-900">Educational Background</h2>
                  <p className="text-neutral-500 pb-4">What's your current academic standing?</p>
                  <div>
                    <label className="block text-sm font-medium mb-1">Current Degree</label>
                    <select className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option>Bachelor of Science in Computer Science</option>
                      <option>Bachelor of Arts</option>
                      <option>Master's Degree</option>
                      <option>High School Diploma</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">College/University</label>
                    <input type="text" className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="e.g. Stanford University" />
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-neutral-900">Skills & Personality</h2>
                  <p className="text-neutral-500 pb-4">What are you good at? What do you enjoy?</p>
                  <div>
                    <label className="block text-sm font-medium mb-1">Top Technical Skills (comma separated)</label>
                    <input type="text" className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="React, Python, Data Analysis..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Top Soft Skills</label>
                    <input type="text" className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Communication, Leadership..." />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Hobbies & Interests</label>
                    <textarea className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none resize-none" rows={2} placeholder="Reading, Gaming, Hiking..."></textarea>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <h2 className="text-2xl font-bold text-neutral-900">Career Preferences</h2>
                  <p className="text-neutral-500 pb-4">Define your ideal work environment.</p>
                  <div>
                    <label className="block text-sm font-medium mb-2">Preferred Work Style</label>
                    <div className="flex gap-4">
                      {['Remote', 'Hybrid', 'Office'].map(style => (
                        <label key={style} className="flex-1 flex items-center justify-center p-4 border border-neutral-200 rounded-xl cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-colors">
                          <input type="radio" name="workstyle" className="hidden" />
                          <span className="font-medium text-neutral-700">{style}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Preferred Industry</label>
                    <select className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option>Technology / Software</option>
                      <option>Healthcare</option>
                      <option>Finance</option>
                      <option>Education</option>
                      <option>Creative / Design</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Expected Salary Range (Annual)</label>
                    <select className="w-full border border-neutral-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option>$50k - $80k</option>
                      <option>$80k - $120k</option>
                      <option>$120k - $160k</option>
                      <option>$160k+</option>
                    </select>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between items-center mt-8 pt-6 border-t border-neutral-100">
            <button 
              onClick={prevStep}
              className={`flex items-center gap-2 px-4 py-2 text-neutral-500 font-medium hover:text-neutral-900 transition-colors ${currentStep === 0 ? 'invisible' : ''}`}
            >
              <ChevronLeft size={18} /> Back
            </button>
            <button 
              onClick={nextStep}
              className="flex items-center gap-2 bg-neutral-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-neutral-800 transition-colors"
            >
              {currentStep === STEPS.length - 1 ? (
                <>Generate Profile <Sparkles size={18} /></>
              ) : (
                <>Next Step <ChevronRight size={18} /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
