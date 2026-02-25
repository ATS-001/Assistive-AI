import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Cpu, 
  Volume2, 
  Globe, 
  CheckCircle2, 
  ArrowRight, 
  Maximize2, 
  RefreshCw, 
  FileText,
  Shield,
  Smartphone,
  Hospital,
  Activity
} from 'lucide-react';

interface HomeProps {
  onLaunch: () => void;
  onViewAbstract: () => void;
}

export const Home: React.FC<HomeProps> = ({ onLaunch, onViewAbstract }) => {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="pt-12 text-center space-y-8 max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold border border-emerald-100"
        >
          <Activity className="w-3 h-3" />
          Assistive Technology Project
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-2"
        >
          <h1 className="text-5xl font-black tracking-tight text-zinc-900 leading-tight">
            Multimodal AI-Based <br />
            <span className="text-emerald-600">Assistive Communication System</span>
          </h1>
          <p className="text-zinc-500 text-lg max-w-2xl mx-auto leading-relaxed">
            A specialized healthcare support system for special needs individuals, 
            combining facial emotion detection and hand gesture recognition for meaningful interaction.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <button 
            onClick={onLaunch}
            className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center gap-3"
          >
            Launch Recognition Tool <Maximize2 className="w-4 h-4" />
          </button>
          <button 
            onClick={onViewAbstract}
            className="bg-white text-zinc-600 border border-zinc-200 px-8 py-4 rounded-2xl font-bold hover:bg-zinc-50 transition-all flex items-center gap-3"
          >
            View Abstract <FileText className="w-4 h-4" />
          </button>
        </motion.div>
      </section>

      {/* Project Overview */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-3xl font-black tracking-tight">Project Overview</h2>
          <p className="text-zinc-500 leading-relaxed text-lg">
            This project aims to empower individuals with special needs by providing a seamless 
            communication channel through multimodal AI analysis, specifically designed for 
            critical healthcare environments.
          </p>
          <ul className="space-y-4">
            {[
              "Real-time facial emotion recognition",
              "Hand gesture context analysis",
              "Multimodal fusion for accurate interpretation",
              "Emergency alert triggering for critical states"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-zinc-700 font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-emerald-100 rounded-[40px] blur-2xl opacity-50" />
          <img 
            src="https://picsum.photos/seed/ssb-overview/800/600" 
            alt="Project Overview" 
            className="relative rounded-[32px] shadow-2xl border border-white/20 object-cover aspect-video"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Core Technologies */}
      <section className="max-w-7xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-black tracking-tight">Core Technologies</h2>
          <p className="text-zinc-500">Built with modern tools for efficiency and accuracy.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Zap, title: "MediaPipe", desc: "Hand landmark detection with 21 key points for precise gesture tracking.", color: "bg-emerald-50 text-emerald-600" },
            { icon: Cpu, title: "Neural Networks", desc: "Custom-built models optimized for real-time gesture recognition.", color: "bg-blue-50 text-blue-600" },
            { icon: Volume2, title: "Text-to-Speech", desc: "Instant voice output for recognized gestures to facilitate interaction.", color: "bg-yellow-50 text-yellow-600" },
            { icon: Globe, title: "Regional Support", desc: "Support for both English alphabets and Malayalam characters.", color: "bg-indigo-50 text-indigo-600" }
          ].map((tech, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-zinc-100 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className={`w-12 h-12 ${tech.color} rounded-2xl flex items-center justify-center`}>
                <tech.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">{tech.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{tech.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Scope Section */}
      <section className="bg-zinc-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-emerald-500" />
              <h2 className="text-3xl font-black tracking-tight">Current Scope</h2>
            </div>
            <div className="space-y-8">
              {[
                { num: "01", title: "Emotion Recognition", desc: "Accurate detection of facial expressions indicating pain, joy, or distress." },
                { num: "02", title: "Gesture Vocabulary", desc: "Essential gestures like \"Help\", \"Stop\", and \"Call\" are recognized." },
                { num: "03", title: "Multimodal Fusion", desc: "Combining emotion and gesture context for high-priority emergency alerts." }
              ].map((item, i) => (
                <div key={i} className="flex gap-6">
                  <span className="text-emerald-500 font-black text-xl">{item.num}</span>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg">{item.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <ArrowRight className="w-6 h-6 text-emerald-500" />
              <h2 className="text-3xl font-black tracking-tight">Future Scope</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { icon: FileText, title: "Advanced Contextual Reasoning", color: "text-emerald-500" },
                { icon: Smartphone, title: "Wearable Device Integration", color: "text-blue-500" },
                { icon: Hospital, title: "Patient Monitoring System Sync", color: "text-purple-500" },
                { icon: Shield, title: "Privacy-Preserving Edge AI", color: "text-yellow-500" }
              ].map((item, i) => (
                <div key={i} className="bg-zinc-800/50 p-6 rounded-2xl border border-zinc-800 space-y-4">
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                  <h3 className="font-bold text-sm leading-relaxed">{item.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Outcomes */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-black tracking-tight">Project Outcomes</h2>
          <p className="text-zinc-500">The impact and technical achievements of our prototype.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Functional", desc: "Successful interpretation of non-verbal cues into actionable text and speech for healthcare providers.", color: "text-emerald-600" },
            { title: "Technical", desc: "Implementation of a real-time multimodal fusion algorithm running entirely in the browser.", color: "text-blue-600" },
            { title: "Impact", desc: "Enhanced communication for special needs patients, reducing response time in critical situations.", color: "text-indigo-600" }
          ].map((outcome, i) => (
            <div key={i} className="bg-zinc-50 p-10 rounded-[40px] border border-zinc-100 space-y-6">
              <h3 className={`text-2xl font-black ${outcome.color}`}>{outcome.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{outcome.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
