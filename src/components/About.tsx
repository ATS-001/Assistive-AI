import React from 'react';
import { GraduationCap, MapPin, Users, Mail } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto py-12 px-4">
      <div className="mb-12">
        <h2 className="text-4xl font-black tracking-tight mb-6">About the Project</h2>
        <p className="text-zinc-500 text-xl leading-relaxed max-w-3xl">
          The Multimodal AI-Based Assistive Communication System is a graduation project 
          developed by students of Vidya Academy of Science and Technology. Our mission 
          is to leverage modern AI to create tools that enhance healthcare accessibility 
          for individuals with special needs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Institution Card */}
        <div className="bg-white p-10 rounded-[40px] shadow-sm border border-zinc-100">
          <div className="flex items-center gap-6 mb-10">
            <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100">
              <GraduationCap className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Vidya Academy</h3>
              <p className="text-zinc-400 font-medium">Science and Technology</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-zinc-500">
              <MapPin className="w-5 h-5 text-zinc-300" />
              <span className="font-medium">Thrissur, Kerala, India</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-500">
              <Users className="w-5 h-5 text-zinc-300" />
              <span className="font-medium">Department of Computer Science & Engineering</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-500">
              <Mail className="w-5 h-5 text-zinc-300" />
              <span className="font-medium">ssb.project@vidya.edu.in</span>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h3 className="text-2xl font-bold tracking-tight mb-8">The Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "Aaron Thalakkottor Sooraj", role: "Team Lead / Developer" },
              { name: "Abhinav N", role: "ML Engineer" },
              { name: "Adithya Binesh", role: "UI/UX Designer" },
              { name: "Alwin Thomas V", role: "Research & Data" }
            ].map((member, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm hover:border-emerald-100 transition-all group">
                <h4 className="font-bold text-zinc-800 tracking-tight group-hover:text-emerald-600 transition-colors">{member.name}</h4>
                <p className="text-sm text-zinc-400 mt-1 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
