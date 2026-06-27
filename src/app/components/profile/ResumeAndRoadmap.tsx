export function ResumeAndRoadmap() {
  return (
    <div className="bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <h2 className="text-3xl font-black uppercase bg-blue-400 border-4 border-black inline-block px-4 py-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8 transform -rotate-1">
        Resume & Roadmap
      </h2>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1 bg-yellow-300 border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-black text-2xl uppercase border-b-4 border-black pb-2 mb-4">Current Resume</h3>
          <div className="bg-white border-4 border-black h-48 flex items-center justify-center font-black text-xl uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform rotate-1">
            <a href="#" className="underline decoration-4 underline-offset-4 hover:bg-black hover:text-white px-2">Download PDF</a>
          </div>
        </div>
        <div className="flex-1 bg-lime-400 border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="font-black text-2xl uppercase border-b-4 border-black pb-2 mb-4">Career Roadmap</h3>
          <ul className="space-y-4">
            <li className="bg-white border-4 border-black p-3 font-bold flex items-center gap-3">
              <span className="w-6 h-6 bg-black text-white flex items-center justify-center">1</span> Complete PM Module
            </li>
            <li className="bg-white border-4 border-black p-3 font-bold flex items-center gap-3">
              <span className="w-6 h-6 bg-black text-white flex items-center justify-center">2</span> Pass Mock Interview
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
