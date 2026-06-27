export function SkillsAndProgress() {
  return (
    <div className="bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <h2 className="text-3xl font-black uppercase bg-lime-400 border-4 border-black inline-block px-4 py-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8 transform -rotate-1">
        Skills & Progress
      </h2>
      <div className="space-y-8">
        {['React', 'Python', 'System Design'].map((skill, idx) => (
          <div key={idx} className="border-4 border-black p-4 bg-yellow-300 relative">
            <div className="flex justify-between items-center mb-4">
              <span className="font-black text-xl uppercase bg-black text-white px-3 py-1 transform rotate-1">{skill}</span>
              <span className="font-black text-xl">{80 - idx * 10}%</span>
            </div>
            <div className="h-6 w-full bg-white border-4 border-black">
              <div 
                className="h-full bg-pink-400 border-r-4 border-black" 
                style={{ width: `${80 - idx * 10}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
