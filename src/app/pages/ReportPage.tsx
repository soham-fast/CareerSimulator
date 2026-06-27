import { useNavigate, useParams } from "react-router";
import { Download, Share2, Briefcase, GraduationCap, ChevronRight, FileText } from "lucide-react";

export function ReportPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="flex-grow bg-neutral-100 py-12 px-6 flex flex-col items-center">
      <div className="max-w-4xl w-full mb-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-neutral-900">Career Report</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-neutral-200 rounded-lg text-neutral-700 font-medium hover:bg-neutral-50 text-sm">
            <Share2 size={16} /> Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 text-sm">
            <Download size={16} /> Download PDF
          </button>
        </div>
      </div>

      {/* The Report Document */}
      <div className="max-w-4xl w-full bg-white shadow-xl shadow-neutral-200/50 rounded-lg p-12 border border-neutral-200">
        <div className="border-b-2 border-neutral-900 pb-8 mb-8 flex justify-between items-end">
          <div>
            <div className="text-blue-600 font-bold tracking-widest text-sm mb-2">CAREERAI INTELLIGENCE REPORT</div>
            <h2 className="text-4xl font-serif text-neutral-900 font-bold mb-1">Software Engineer</h2>
            <div className="text-neutral-500">Prepared for: John Doe</div>
          </div>
          <div className="text-right">
            <div className="text-5xl font-black text-green-600">94%</div>
            <div className="text-sm font-bold text-neutral-500 uppercase tracking-wider mt-1">Match Score</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-lg font-bold text-neutral-900 border-b border-neutral-200 pb-2 mb-4 flex items-center gap-2">
              <Briefcase size={18} /> Executive Summary
            </h3>
            <p className="text-neutral-700 text-sm leading-relaxed">
              Based on your simulation performance, personality traits, and career goals, you show an exceptional aptitude for Software Engineering. Your logical reasoning and technical execution are in the top 5% of candidates. You thrive in structured environments but need to develop cross-functional communication skills.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-bold text-neutral-900 border-b border-neutral-200 pb-2 mb-4 flex items-center gap-2">
              <GraduationCap size={18} /> Skill Gap Analysis
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-neutral-700">Algorithm Design</span>
                  <span className="text-green-600 font-bold">Strong</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden"><div className="h-full bg-green-500 w-9/12"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-neutral-700">System Architecture</span>
                  <span className="text-yellow-600 font-bold">Developing</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden"><div className="h-full bg-yellow-500 w-5/12"></div></div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-neutral-700">Stakeholder Mgmt.</span>
                  <span className="text-red-600 font-bold">Action Needed</span>
                </div>
                <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden"><div className="h-full bg-red-500 w-3/12"></div></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-lg font-bold text-neutral-900 border-b border-neutral-200 pb-2 mb-6 flex items-center gap-2">
            <FileText size={18} /> Career Trajectory
          </h3>
          <div className="relative border-l-2 border-blue-200 ml-3 space-y-8">
            <div className="relative pl-6">
              <div className="absolute w-3 h-3 bg-blue-600 rounded-full -left-[7px] top-1"></div>
              <div className="font-bold text-neutral-900">Junior Engineer (Years 0-2)</div>
              <div className="text-sm text-neutral-500 mb-1">Expected Salary: $80k - $110k</div>
              <div className="text-sm text-neutral-700">Focus on mastering core languages, writing tests, and understanding the codebase.</div>
            </div>
            <div className="relative pl-6">
              <div className="absolute w-3 h-3 bg-neutral-300 rounded-full -left-[7px] top-1"></div>
              <div className="font-bold text-neutral-900">Mid-Level Engineer (Years 2-5)</div>
              <div className="text-sm text-neutral-500 mb-1">Expected Salary: $120k - $160k</div>
              <div className="text-sm text-neutral-700">Owning features end-to-end, mentoring juniors, and contributing to architecture discussions.</div>
            </div>
            <div className="relative pl-6">
              <div className="absolute w-3 h-3 bg-neutral-300 rounded-full -left-[7px] top-1"></div>
              <div className="font-bold text-neutral-900">Senior Engineer / Tech Lead (Years 5+)</div>
              <div className="text-sm text-neutral-500 mb-1">Expected Salary: $170k+</div>
              <div className="text-sm text-neutral-700">System design, cross-team collaboration, technical strategy, and leadership.</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl w-full mt-8 flex justify-center">
        <button 
          onClick={() => navigate(`/roadmap/${id}`)}
          className="flex items-center gap-2 bg-neutral-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-neutral-800 transition-colors shadow-lg"
        >
          View Personalized Learning Roadmap <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
