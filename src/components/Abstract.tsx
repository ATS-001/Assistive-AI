import React from 'react';
import { FileText, CheckCircle2, Zap, Globe, Lightbulb, Flag, Compass } from 'lucide-react';

export const Abstract: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 py-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-zinc-200 space-y-12">
        
        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-emerald-600" />
            <h2 className="text-2xl font-black tracking-tight">Project Abstract</h2>
          </div>
          <p className="text-zinc-600 leading-relaxed">
            This project presents a Multimodal AI-Based Assistive Communication System designed specifically for individuals with severe motor impairments or non-verbal conditions. By leveraging advanced computer vision and real-time machine learning, the system interprets facial micro-expressions and hand gestures to facilitate seamless communication between patients and healthcare providers.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Compass className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-black tracking-tight">Project Overview</h2>
          </div>
          <p className="text-zinc-600 leading-relaxed">
            The system operates as a touchless interface, utilizing a standard webcam to track 468 facial landmarks and 21 hand joints. It employs a late-fusion architecture to combine emotional context with specific gestures, ensuring that the interpreted output is both accurate and contextually relevant for clinical settings.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              <h2 className="text-xl font-black tracking-tight">Functional Outcomes</h2>
            </div>
            <ul className="space-y-2 text-zinc-600 text-sm">
              <li>• Real-time detection of 6+ critical gestures.</li>
              <li>• Interpretation of 5+ core emotional states.</li>
              <li>• Instant Text-to-Speech vocalization.</li>
              <li>• Automated emergency alert triggering.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-yellow-500" />
              <h2 className="text-xl font-black tracking-tight">Technical Outcomes</h2>
            </div>
            <ul className="space-y-2 text-zinc-600 text-sm">
              <li>• Sub-100ms inference latency on client-side.</li>
              <li>• Robust performance across varying light conditions.</li>
              <li>• Privacy-first architecture (no data leaves the device).</li>
              <li>• Cross-platform web-based compatibility.</li>
            </ul>
          </section>
        </div>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Globe className="w-6 h-6 text-indigo-600" />
            <h2 className="text-2xl font-black tracking-tight">Impact Outcomes</h2>
          </div>
          <p className="text-zinc-600 leading-relaxed">
            Reduces the communication barrier for locked-in syndrome patients, lowers the cost of assistive technology by 90% compared to hardware-specific solutions, and improves patient autonomy in healthcare environments.
          </p>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-6 h-6 text-orange-500" />
            <h2 className="text-2xl font-black tracking-tight">Core Technologies Used</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {['MediaPipe', 'TensorFlow.js', 'React', 'Web Speech API', 'Tailwind CSS', 'Vite'].map(tech => (
              <span key={tech} className="px-3 py-1 bg-zinc-100 text-zinc-600 rounded-full text-xs font-bold">{tech}</span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex items-center gap-3">
            <Flag className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl font-black tracking-tight">Conclusion</h2>
          </div>
          <p className="text-zinc-600 leading-relaxed italic">
            "Empowering voices through vision, our system bridges the gap between silence and care, ensuring every patient is heard, understood, and protected."
          </p>
        </section>

      </div>
    </div>
  );
};
