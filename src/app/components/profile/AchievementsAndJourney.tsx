export function AchievementsAndJourney() {
  return (
    <div className="bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
      <h2 className="text-3xl font-black uppercase bg-pink-400 border-4 border-black inline-block px-4 py-2 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] mb-8 transform rotate-1">
        Journey & Achievements
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[1, 2, 3, 4].map((achievement) => (
          <div key={achievement} className="bg-cyan-400 border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex gap-4 hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all">
            <div className="w-16 h-16 bg-white border-4 border-black rounded-full flex items-center justify-center font-black text-2xl shrink-0 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              🏆
            </div>
            <div>
              <h3 className="font-black text-xl uppercase bg-white px-2 border-2 border-black inline-block mb-2">Badge {achievement}</h3>
              <p className="font-bold border-t-2 border-black pt-2">Completed high-level simulation {achievement} with top scores.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
