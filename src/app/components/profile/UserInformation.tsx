import { Edit2 } from "lucide-react";

export function UserInformation() {
  const sections = [
    {
      title: "Personal Information",
      color: "bg-blue-400",
      data: [
        { label: "Full Name", value: "John Doe" },
        { label: "Date of Birth", value: "Oct 15, 1998" },
        { label: "Gender", value: "Male" },
        { label: "Country", value: "United States" },
        { label: "City", value: "San Francisco" },
        { label: "Languages", value: "English, Spanish" },
      ]
    },
    {
      title: "Education",
      color: "bg-lime-400",
      data: [
        { label: "Current Degree", value: "B.S. Computer Science" },
        { label: "College", value: "Stanford University" },
        { label: "Graduation Year", value: "2024" },
        { label: "CGPA", value: "3.8/4.0" },
      ]
    },
    {
      title: "Career Information",
      color: "bg-purple-400",
      data: [
        { label: "Dream Career", value: "Software Engineer" },
        { label: "Preferred Industry", value: "Technology / AI" },
        { label: "Expected Salary", value: "$120k - $150k" },
        { label: "Experience Level", value: "Entry Level" },
      ]
    }
  ];

  const tagSections = [
    {
      title: "Skills",
      color: "bg-yellow-300",
      tags: ["React", "Python", "Node.js", "System Design", "Communication", "Agile"]
    },
    {
      title: "Interests",
      color: "bg-pink-400",
      tags: ["Artificial Intelligence", "Web Development", "Startups", "Open Source"]
    },
    {
      title: "Personality",
      color: "bg-cyan-400",
      tags: ["Analytical", "Leadership", "Team Player", "Creative Problem Solver"]
    }
  ];

  return (
    <div className="space-y-12">
      {sections.map((section, i) => (
        <div key={i} className={`bg-white p-8 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative group ${i % 2 === 0 ? "transform -rotate-1" : "transform rotate-1"}`}>
          
          <button className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-400 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-black hover:text-yellow-400 transition-colors z-10">
            <Edit2 size={24} className="font-black" />
          </button>
          
          <h2 className={`text-2xl font-black uppercase tracking-widest ${section.color} border-4 border-black inline-block px-4 py-2 mb-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
            {section.title}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
            {section.data.map((item, j) => (
              <div key={j} className="flex flex-col border-b-4 border-black pb-2">
                <div className="text-sm font-black uppercase text-black bg-yellow-300 self-start px-2 py-0.5 border-2 border-black mb-2">{item.label}</div>
                <div className="text-xl font-bold text-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-6">
        {tagSections.map((section, i) => (
          <div key={i} className={`${section.color} p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative flex flex-col hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all`}>
            <button className="absolute -top-3 -right-3 w-10 h-10 bg-white border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center hover:bg-black hover:text-white transition-colors z-10">
              <Edit2 size={18} />
            </button>
            <h2 className="text-xl font-black uppercase bg-white text-black border-4 border-black inline-block px-3 py-1 self-start mb-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transform -rotate-2">
              {section.title}
            </h2>
            <div className="flex flex-wrap gap-3 mt-auto">
              {section.tags.map((tag, j) => (
                <span key={j} className="bg-white text-black border-4 border-black px-3 py-1.5 text-sm font-black uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
