import { motion } from "motion/react";
import { useState } from "react";
import { ProfileHeader } from "../components/profile/ProfileHeader";
import { QuickStats } from "../components/profile/QuickStats";
import { UserInformation } from "../components/profile/UserInformation";
import { SkillsAndProgress } from "../components/profile/SkillsAndProgress";
import { AchievementsAndJourney } from "../components/profile/AchievementsAndJourney";
import { ResumeAndRoadmap } from "../components/profile/ResumeAndRoadmap";
import { AccountSettings } from "../components/profile/AccountSettings";

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="flex-grow bg-yellow-400 text-black pb-24 font-mono font-bold selection:bg-black selection:text-white min-h-screen">
      {/* Header Profile Section */}
      <ProfileHeader />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-4 border-b-4 border-black mb-12 sticky top-16 bg-yellow-400 z-30 pt-4 pb-0">
          {[
            { id: "overview", label: "Overview" },
            { id: "skills", label: "Skills" },
            { id: "journey", label: "Journey" },
            { id: "career", label: "Resume" },
            { id: "settings", label: "Settings" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 text-lg font-black uppercase tracking-widest border-4 border-black border-b-0 transition-all ${
                activeTab === tab.id 
                  ? "bg-black text-yellow-400 translate-y-1" 
                  : "bg-white text-black hover:bg-pink-400 hover:-translate-y-1"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "overview" && (
            <div className="space-y-12">
              <QuickStats />
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                  <UserInformation />
                </div>
                <div className="space-y-12">
                  <div className="bg-pink-400 p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sticky top-36">
                    <h3 className="font-black text-2xl uppercase mb-6 bg-black text-white inline-block px-2 py-1 transform -rotate-2">
                      Profile Tips
                    </h3>
                    <ul className="space-y-4 text-base font-bold">
                      <li className="flex items-start gap-3 bg-white p-3 border-2 border-black">
                        <div className="w-4 h-4 bg-black mt-1 shrink-0" />
                        Add more technical skills to boost your AI matches.
                      </li>
                      <li className="flex items-start gap-3 bg-white p-3 border-2 border-black">
                        <div className="w-4 h-4 bg-black mt-1 shrink-0" />
                        Complete a Product Manager simulation to unlock the Explorer badge.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "skills" && <SkillsAndProgress />}
          
          {activeTab === "journey" && <AchievementsAndJourney />}
          
          {activeTab === "career" && <ResumeAndRoadmap />}
          
          {activeTab === "settings" && <AccountSettings />}
        </motion.div>
      </div>
    </div>
  );
}
