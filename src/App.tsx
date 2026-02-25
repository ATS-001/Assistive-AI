import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, 
  AlertTriangle, 
  MessageSquare, 
  ShieldAlert, 
  Info, 
  Volume2, 
  Settings,
  Heart,
  User,
  Clock,
  ChevronRight,
  Camera,
  CameraOff,
  List,
  X,
  FileText
} from 'lucide-react';
import { CameraView } from './components/CameraView';
import { Blueprint } from './components/Blueprint';
import { About } from './components/About';
import { Abstract } from './components/Abstract';
import { Home } from './components/Home';
import { Emotion, Gesture, CommunicationOutput } from './types';
import { fuseMultimodalInput, speak } from './utils/ai-logic';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Tab = 'home' | 'translator' | 'blueprint' | 'about' | 'abstract';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>('Neutral');
  const [currentGesture, setCurrentGesture] = useState<Gesture>('None');
  const [output, setOutput] = useState<CommunicationOutput | null>(null);
  const [history, setHistory] = useState<{ text: string; time: string; priority: string }[]>([]);
  const [isAutoSpeak, setIsAutoSpeak] = useState(true);
  const [isCameraEnabled, setIsCameraEnabled] = useState(true);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [footerModal, setFooterModal] = useState<'privacy' | 'hipaa' | 'documentation' | null>(null);
  const [isMirrored, setIsMirrored] = useState(true);

  const outputRef = useRef<CommunicationOutput | null>(null);

  const handleDetection = useCallback((emotion: Emotion, gesture: Gesture) => {
    if (!isCameraEnabled) return;
    
    setCurrentEmotion(emotion);
    setCurrentGesture(gesture);
    
    const result = fuseMultimodalInput(emotion, gesture);
    
    // Only update if text changed to avoid spam
    if (result.text !== outputRef.current?.text) {
      outputRef.current = result;
      setOutput(result);
      
      if (result.text !== "Patient is stable and neutral.") {
        setHistory(prev => [{
          text: result.text,
          time: new Date().toLocaleTimeString(),
          priority: result.priority
        }, ...prev]);

        if (isAutoSpeak) {
          speak(result.text);
        }
      }
    }
  }, [isAutoSpeak, isCameraEnabled]);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 font-sans selection:bg-emerald-100">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-200">
              <Activity className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight leading-none">AssistiveAI</h1>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold mt-1">Multimodal Healthcare System</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1">
              {[
                { id: 'home', label: 'Home' },
                { id: 'translator', label: 'Translator' },
                { id: 'abstract', label: 'Abstract' },
                { id: 'about', label: 'About' }
              ].map((tab, i) => (
                <button 
                  key={`${tab.id}-${i}`}
                  onClick={() => setActiveTab(tab.id as Tab)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all",
                    activeTab === tab.id ? "bg-emerald-50 text-emerald-600" : "text-zinc-500 hover:text-zinc-800"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 text-zinc-400 hover:text-zinc-600 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'home' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Home 
                onLaunch={() => setActiveTab('translator')} 
                onViewAbstract={() => setActiveTab('abstract')}
              />
            </motion.div>
          ) : activeTab === 'translator' ? (
            <motion.div 
              key="translator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Column: Camera & Live Output */}
              <div className="lg:col-span-8 space-y-8">
                <div className="relative">
                  <CameraView onDetection={handleDetection} enabled={isCameraEnabled} />
                  <button 
                    onClick={() => setIsCameraEnabled(!isCameraEnabled)}
                    className={cn(
                      "absolute bottom-6 right-6 p-4 rounded-2xl shadow-2xl transition-all flex items-center gap-3 font-bold text-sm",
                      isCameraEnabled ? "bg-red-600 text-white" : "bg-emerald-600 text-white"
                    )}
                  >
                    {isCameraEnabled ? <><CameraOff className="w-5 h-5" /> Disable Camera</> : <><Camera className="w-5 h-5" /> Enable Camera</>}
                  </button>
                </div>
                
                {/* Live Analysis Card */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200 relative overflow-hidden">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-50 rounded-lg">
                        <MessageSquare className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h2 className="font-bold text-xl">Live AI Interpretation</h2>
                    </div>
                    <button 
                      onClick={() => setIsAutoSpeak(!isAutoSpeak)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all",
                        isAutoSpeak ? "bg-emerald-600 text-white" : "bg-zinc-100 text-zinc-500"
                      )}
                    >
                      <Volume2 className="w-4 h-4" />
                      {isAutoSpeak ? "TTS ENABLED" : "TTS MUTED"}
                    </button>
                  </div>

                  <div className={cn(
                    "p-6 rounded-2xl border-2 transition-all duration-500",
                    output?.isEmergency 
                      ? "bg-red-50 border-red-200 text-red-900" 
                      : "bg-zinc-50 border-zinc-100 text-zinc-800"
                  )}>
                    <p className="text-2xl font-medium leading-relaxed">
                      {isCameraEnabled ? (output?.text || "Waiting for input...") : "Camera is disabled. Enable to start detection."}
                    </p>
                  </div>

                  {output?.isEmergency && isCameraEnabled && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="mt-6 flex items-center gap-4 p-4 bg-red-600 text-white rounded-2xl shadow-xl shadow-red-200"
                    >
                      <ShieldAlert className="w-8 h-8 animate-pulse" />
                      <div>
                        <p className="font-black text-lg uppercase tracking-tight">Emergency Alert Triggered</p>
                        <p className="text-sm opacity-90">Nursing station notified. Immediate response required.</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Right Column: Stats & History */}
              <div className="lg:col-span-4 space-y-8">
                {/* Status Bento */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Emotion</p>
                    <p className="text-2xl font-black text-emerald-600">{isCameraEnabled ? currentEmotion : '---'}</p>
                  </div>
                  <div className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Gesture</p>
                    <p className="text-2xl font-black text-blue-600">{isCameraEnabled ? currentGesture : '---'}</p>
                  </div>
                </div>

                {/* Patient Vitals (Simulated) */}
                <div className="bg-zinc-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Heart className="w-24 h-24" />
                  </div>
                  <h3 className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6">Patient Vitals</h3>
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500 text-sm">Heart Rate</span>
                      <span className="text-xl font-mono">72 <span className="text-xs opacity-50">BPM</span></span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        animate={{ x: [0, 100, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-1/3 h-full bg-emerald-500"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-500 text-sm">SpO2</span>
                      <span className="text-xl font-mono">98 <span className="text-xs opacity-50">%</span></span>
                    </div>
                  </div>
                </div>

                {/* History */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-zinc-200">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg">Communication Log</h3>
                    <button 
                      onClick={() => setShowAllHistory(true)}
                      className="p-2 bg-zinc-100 rounded-lg text-zinc-500 hover:text-emerald-600 transition-colors"
                      title="View All Communications"
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    {history.length === 0 ? (
                      <p className="text-center py-8 text-zinc-400 text-sm italic">No recent activity</p>
                    ) : (
                      history.slice(0, 5).map((item, i) => (
                        <div key={i} className="group flex items-start gap-3 p-3 rounded-2xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100">
                          <div className={cn(
                            "w-2 h-2 mt-2 rounded-full shrink-0",
                            item.priority === 'Emergency' ? "bg-red-500" : 
                            item.priority === 'High' ? "bg-orange-500" : "bg-emerald-500"
                          )} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-zinc-800 line-clamp-2">{item.text}</p>
                            <p className="text-[10px] text-zinc-400 mt-1 font-mono uppercase">{item.time}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-500 transition-colors" />
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'blueprint' ? (
            <motion.div 
              key="blueprint"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <div className="max-w-4xl mx-auto mb-8 flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                  <Info className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-black tracking-tight">Technical Blueprint</h2>
                  <p className="text-zinc-500">System architecture and implementation details for research purposes.</p>
                </div>
              </div>
              <Blueprint />
            </motion.div>
          ) : activeTab === 'about' ? (
            <motion.div 
              key="about"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <div className="max-w-4xl mx-auto mb-8 flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                  <User className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-black tracking-tight">About Project</h2>
                  <p className="text-zinc-500">Team and institutional information.</p>
                </div>
              </div>
              <About />
            </motion.div>
          ) : (
            <motion.div 
              key="abstract"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <div className="max-w-4xl mx-auto mb-8 flex items-center gap-4">
                <div className="p-3 bg-white rounded-2xl border border-zinc-200 shadow-sm">
                  <FileText className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-3xl font-black tracking-tight">Project Abstract</h2>
                  <p className="text-zinc-500">Comprehensive overview and outcomes of the research.</p>
                </div>
              </div>
              <Abstract />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* History Modal */}
      <AnimatePresence>
        {showAllHistory && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAllHistory(false)}
              className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-8 border-b border-zinc-100 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-black tracking-tight">Full Communication Log</h2>
                  <p className="text-zinc-500 text-sm">All historical detections for this session.</p>
                </div>
                <button 
                  onClick={() => setShowAllHistory(false)}
                  className="p-2 hover:bg-zinc-100 rounded-xl transition-colors"
                >
                  <X className="w-6 h-6 text-zinc-400" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 space-y-4">
                {history.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                    <div className={cn(
                      "w-3 h-3 mt-1.5 rounded-full shrink-0",
                      item.priority === 'Emergency' ? "bg-red-500" : 
                      item.priority === 'High' ? "bg-orange-500" : "bg-emerald-500"
                    )} />
                    <div className="flex-1">
                      <p className="font-bold text-zinc-800">{item.text}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-[10px] font-mono uppercase text-zinc-400 bg-white px-2 py-1 rounded border border-zinc-200">{item.time}</span>
                        <span className={cn(
                          "text-[10px] font-bold uppercase px-2 py-1 rounded",
                          item.priority === 'Emergency' ? "bg-red-100 text-red-600" : 
                          item.priority === 'High' ? "bg-orange-100 text-orange-600" : "bg-emerald-100 text-emerald-600"
                        )}>{item.priority}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-zinc-200 mt-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-zinc-400">Developed by Students of Vidya Academy of Science and Technology</p>
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setFooterModal('privacy')}
              className="text-xs font-bold text-zinc-500 hover:text-emerald-600 uppercase tracking-widest"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => setFooterModal('hipaa')}
              className="text-xs font-bold text-zinc-500 hover:text-emerald-600 uppercase tracking-widest"
            >
              HIPAA Compliance
            </button>
            <button 
              onClick={() => setFooterModal('documentation')}
              className="text-xs font-bold text-zinc-500 hover:text-emerald-600 uppercase tracking-widest"
            >
              Documentation
            </button>
          </div>
        </div>
      </footer>

      {/* Settings Modal */}
      <AnimatePresence>
        {isSettingsOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-100 rounded-lg">
                    <Settings className="w-5 h-5 text-zinc-600" />
                  </div>
                  <h2 className="text-xl font-black tracking-tight">Settings</h2>
                </div>
                <button 
                  onClick={() => setIsSettingsOpen(false)}
                  className="p-2 hover:bg-zinc-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-zinc-400" />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-zinc-800">Auto-speak (TTS)</p>
                    <p className="text-xs text-zinc-500">Automatically announce detections</p>
                  </div>
                  <button 
                    onClick={() => setIsAutoSpeak(!isAutoSpeak)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-all relative",
                      isAutoSpeak ? "bg-emerald-500" : "bg-zinc-200"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                      isAutoSpeak ? "left-7" : "left-1"
                    )} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-zinc-800">Mirror Camera</p>
                    <p className="text-xs text-zinc-500">Flip the camera preview horizontally</p>
                  </div>
                  <button 
                    onClick={() => setIsMirrored(!isMirrored)}
                    className={cn(
                      "w-12 h-6 rounded-full transition-all relative",
                      isMirrored ? "bg-emerald-500" : "bg-zinc-200"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                      isMirrored ? "left-7" : "left-1"
                    )} />
                  </button>
                </div>
                <div className="pt-4 border-t border-zinc-100">
                  <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">System Info</p>
                  <div className="bg-zinc-50 p-4 rounded-2xl space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">Version</span>
                      <span className="font-mono font-bold">1.2.0-stable</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-zinc-500">AI Engine</span>
                      <span className="font-mono font-bold text-emerald-600">MediaPipe v0.10</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Modals */}
      <AnimatePresence>
        {footerModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFooterModal(null)}
              className="absolute inset-0 bg-zinc-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            >
              <div className="p-8 border-b border-zinc-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-50 rounded-lg">
                    {footerModal === 'privacy' && <ShieldAlert className="w-5 h-5 text-emerald-600" />}
                    {footerModal === 'hipaa' && <Activity className="w-5 h-5 text-emerald-600" />}
                    {footerModal === 'documentation' && <FileText className="w-5 h-5 text-emerald-600" />}
                  </div>
                  <h2 className="text-2xl font-black tracking-tight">
                    {footerModal === 'privacy' && "Privacy Policy"}
                    {footerModal === 'hipaa' && "HIPAA Compliance"}
                    {footerModal === 'documentation' && "Documentation"}
                  </h2>
                </div>
                <button 
                  onClick={() => setFooterModal(null)}
                  className="p-2 hover:bg-zinc-100 rounded-xl transition-colors"
                >
                  <X className="w-6 h-6 text-zinc-400" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-8 space-y-6">
                {footerModal === 'privacy' && (
                  <div className="space-y-4 text-zinc-600 leading-relaxed">
                    <p className="font-bold text-zinc-800">Edge-Based Processing</p>
                    <p>All video analysis and AI inference happen directly on your device. We do not transmit, store, or process any video data on external servers.</p>
                    <p className="font-bold text-zinc-800">Data Collection</p>
                    <p>This application does not collect personal identification information (PII). Communication logs are stored in temporary session memory and are cleared upon page refresh.</p>
                    <p className="font-bold text-zinc-800">Third-Party Services</p>
                    <p>We use MediaPipe for computer vision and the Web Speech API for text-to-speech. Both operate locally within your browser environment.</p>
                  </div>
                )}
                {footerModal === 'hipaa' && (
                  <div className="space-y-4 text-zinc-600 leading-relaxed">
                    <p className="font-bold text-zinc-800">Privacy-First Architecture</p>
                    <p>AssistiveAI is designed to be HIPAA-compliant by ensuring that no Protected Health Information (PHI) is ever transmitted over the network.</p>
                    <p className="font-bold text-zinc-800">Technical Safeguards</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>No cloud storage of patient interactions.</li>
                      <li>Local execution of all machine learning models.</li>
                      <li>Session-only data persistence.</li>
                    </ul>
                    <p className="font-bold text-zinc-800">Compliance Statement</p>
                    <p>As a research prototype, this system demonstrates how AI can be deployed in a healthcare setting while maintaining strict adherence to patient privacy standards.</p>
                  </div>
                )}
                {footerModal === 'documentation' && (
                  <div className="space-y-6 text-zinc-600 leading-relaxed">
                    <div>
                      <p className="font-bold text-zinc-800 mb-2">How it Works</p>
                      <p>The system uses your webcam to track 468 facial landmarks and 21 hand landmarks. These are processed in real-time to identify patterns corresponding to emotions and specific gestures.</p>
                    </div>
                    <div>
                      <p className="font-bold text-zinc-800 mb-2">Supported Emotions</p>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Neutral</div>
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Happy</div>
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Sad / Pain</div>
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Surprised</div>
                      </div>
                    </div>
                    <div>
                      <p className="font-bold text-zinc-800 mb-2">Supported Gestures</p>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Help (Open Palm)</div>
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Stop (Closed Fist)</div>
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Yes (Thumbs Up)</div>
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">No (Thumbs Down)</div>
                        <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">Call (Phone Sign)</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="p-8 border-t border-zinc-100 bg-zinc-50">
                <button 
                  onClick={() => setFooterModal(null)}
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
