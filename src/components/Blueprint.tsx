import React from 'react';
import Markdown from 'react-markdown';

const blueprintMarkdown = `
# Technical Blueprint: Multimodal Assistive Communication System

## 1. Problem Statement
Individuals with severe motor impairments or non-verbal conditions (e.g., ALS, Cerebral Palsy, post-stroke recovery) often struggle to communicate basic needs or distress. Existing AAC (Augmentative and Alternative Communication) devices are often expensive, require physical contact, or have high latency. A touchless, multimodal system that interprets facial micro-expressions and hand gestures provides a more natural and rapid communication channel for healthcare support.

## 2. System Architecture
\`\`\`text
[ Input Layer ] -> [ Processing Layer ] -> [ Fusion Layer ] -> [ Output Layer ]
      |                  |                    |                  |
Webcam Feed ----> MediaPipe FaceMesh ----> Contextual Logic ----> Text-to-Speech
      |                  |                    |                  |
      +---------> MediaPipe Hands --------> Emergency Trigger ----> UI Dashboard
                                              Algorithm           |
                                                                  +-> Remote Alert
\`\`\`

## 3. Technology Stack Justification
- **React + Vite**: High-performance frontend framework for real-time UI updates.
- **MediaPipe**: State-of-the-art ML solutions for live perception. FaceMesh provides 468 3D landmarks for subtle emotion detection.
- **TensorFlow.js**: Enables client-side inference, ensuring data privacy (HIPAA compliance) and low latency.
- **Web Speech API**: Native browser support for high-quality text-to-speech without server round-trips.
- **Tailwind CSS**: Utility-first styling for a clean, accessible medical dashboard.

## 4. Facial Emotion Detection Approach
- **Model**: MediaPipe Face Mesh + Custom Landmark Classifier.
- **Reasoning**: Instead of raw pixel-based CNNs, we use landmark coordinates. This reduces dimensionality and makes the system robust to lighting variations and different skin tones.
- **Logic**: We calculate Euclidean distances between specific landmarks (e.g., lip corners, eyebrow height) to classify emotions like 'Pain', 'Sadness', or 'Satisfaction'.

## 5. Gesture Recognition Approach
- **Model**: MediaPipe Hands.
- **Training Strategy**: Transfer learning on a pre-trained hand landmark model. We define gestures based on the relative positions of finger tips and joints (e.g., 'Help' = open palm, 'Stop' = raised hand).
- **Classification**: A simple heuristic-based classifier or a small MLP (Multi-Layer Perceptron) trained on landmark datasets.

## 6. Multimodal Fusion Logic
The system uses **Late Fusion**. Emotion and Gesture are processed independently and then combined in a decision-making module.
- **Formula**: \`Output = f(Emotion_t, Gesture_t)\`
- **Example**: \`Emotion: Sad\` + \`Gesture: Help\` => \`Priority: Emergency (High Distress)\`.

## 7. Emergency Trigger Algorithm
A weighted scoring system:
- **Critical Gestures**: 'Help', 'Pain' (Weight: 1.0)
- **Distress Emotions**: 'Pain', 'Extreme Anger' (Weight: 0.8)
- **Threshold**: If \`Score > 0.75\`, trigger immediate visual and auditory alerts.

## 8. Performance Optimization
- **Worker Threads**: Offloading MediaPipe processing to Web Workers to keep the UI thread responsive at 60fps.
- **Quantization**: Using quantized TFJS models to reduce memory footprint.
- **Frame Skipping**: Processing every 2nd or 3rd frame if hardware constraints are detected.

## 9. Future Scope
- **Eye Tracking**: Integration of Gaze detection for more granular control.
- **IoT Integration**: Triggering physical nurse-call buttons via smart home protocols.
- **LLM Context**: Using Gemini API to generate more empathetic and context-aware responses based on history.
`;

export const Blueprint: React.FC = () => {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-200 max-w-4xl mx-auto my-8 overflow-hidden">
      <div className="prose prose-zinc max-w-none">
        <div className="markdown-body">
          <Markdown>{blueprintMarkdown}</Markdown>
        </div>
      </div>
    </div>
  );
};
