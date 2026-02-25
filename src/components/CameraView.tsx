import React, { useRef, useEffect, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { FaceMesh, Results as FaceResults } from '@mediapipe/face_mesh';
import { Hands, Results as HandResults } from '@mediapipe/hands';
import * as cam from '@mediapipe/camera_utils';
import { Emotion, Gesture } from '../types';
import { AlertTriangle } from 'lucide-react';

interface CameraViewProps {
  onDetection: (emotion: Emotion, gesture: Gesture) => void;
  enabled?: boolean;
}

export const CameraView: React.FC<CameraViewProps> = ({ onDetection, enabled = true }) => {
  const webcamRef = useRef<Webcam>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUserMediaError = useCallback((err: string | DOMException) => {
    console.error("Camera error:", err);
    if (err instanceof DOMException && err.name === 'NotAllowedError') {
      setError("Camera access denied. Please enable camera permissions in your browser settings and refresh the page.");
    } else {
      setError("Failed to acquire camera feed. Please ensure your camera is connected and not in use by another application.");
    }
  }, []);

  const detectEmotion = (landmarks: any): Emotion => {
    if (!landmarks || landmarks.length === 0) return 'Neutral';
    
    // Simple heuristic-based emotion detection using landmarks
    // 13: upper lip, 14: lower lip
    // 10: forehead, 152: chin
    // 33, 133: left eye
    // 362, 263: right eye
    
    const upperLip = landmarks[13];
    const lowerLip = landmarks[14];
    const mouthOpen = Math.abs(upperLip.y - lowerLip.y);
    
    const leftEyeTop = landmarks[159];
    const leftEyeBottom = landmarks[145];
    const leftEyeOpen = Math.abs(leftEyeTop.y - leftEyeBottom.y);
    
    const browLeftInner = landmarks[52];
    const browRightInner = landmarks[282];
    const browDistance = Math.abs(browLeftInner.x - browRightInner.x);

    if (mouthOpen > 0.05 && leftEyeOpen < 0.01) return 'Pain';
    if (mouthOpen > 0.04) return 'Surprised';
    if (mouthOpen < 0.01 && browDistance < 0.15) return 'Angry';
    if (mouthOpen > 0.02) return 'Happy';
    
    return 'Neutral';
  };

  const detectGesture = (landmarks: any): Gesture => {
    if (!landmarks || landmarks.length === 0) return 'None';
    
    // MediaPipe Hands landmarks: 0: wrist, 4: thumb tip, 8: index tip, 12: middle tip, 16: ring tip, 20: pinky tip
    const hand = landmarks[0];
    const wrist = hand[0];
    const thumbTip = hand[4];
    const indexTip = hand[8];
    const middleTip = hand[12];
    const ringTip = hand[16];
    const pinkyTip = hand[20];

    // Simple heuristics
    const isIndexUp = indexTip.y < hand[6].y;
    const isMiddleUp = middleTip.y < hand[10].y;
    const isRingUp = ringTip.y < hand[14].y;
    const isPinkyUp = pinkyTip.y < hand[18].y;
    const isThumbUp = thumbTip.y < hand[2].y;

    // All fingers up = Stop/Help
    if (isIndexUp && isMiddleUp && isRingUp && isPinkyUp) return 'Stop';
    
    // Index up only = Call
    if (isIndexUp && !isMiddleUp && !isRingUp && !isPinkyUp) return 'Call';
    
    // Thumb up = Yes
    if (isThumbUp && !isIndexUp && !isMiddleUp) return 'Yes';
    
    // Closed fist (all down) = Pain/Help
    if (!isIndexUp && !isMiddleUp && !isRingUp && !isPinkyUp) return 'Pain';

    return 'None';
  };

  const onResults = useCallback((faceResults: FaceResults, handResults: HandResults) => {
    if (!canvasRef.current || !webcamRef.current?.video) return;

    const canvasCtx = canvasRef.current.getContext('2d');
    if (!canvasCtx) return;

    canvasCtx.save();
    canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    
    // Draw face landmarks (simplified)
    if (faceResults.multiFaceLandmarks) {
      for (const landmarks of faceResults.multiFaceLandmarks) {
        const emotion = detectEmotion(landmarks);
        
        // Draw some key points for visual feedback
        canvasCtx.fillStyle = '#10b981';
        [13, 14, 159, 145, 52, 282].forEach(idx => {
          const pt = landmarks[idx];
          canvasCtx.beginPath();
          canvasCtx.arc(pt.x * canvasRef.current!.width, pt.y * canvasRef.current!.height, 2, 0, 2 * Math.PI);
          canvasCtx.fill();
        });

        // Pass to parent
        const gesture = handResults.multiHandLandmarks ? detectGesture(handResults.multiHandLandmarks) : 'None';
        onDetection(emotion, gesture);
      }
    }

    // Draw hand landmarks
    if (handResults.multiHandLandmarks) {
      for (const landmarks of handResults.multiHandLandmarks) {
        canvasCtx.fillStyle = '#3b82f6';
        landmarks.forEach(pt => {
          canvasCtx.beginPath();
          canvasCtx.arc(pt.x * canvasRef.current!.width, pt.y * canvasRef.current!.height, 3, 0, 2 * Math.PI);
          canvasCtx.fill();
        });
      }
    }
    
    canvasCtx.restore();
  }, [onDetection]);

  useEffect(() => {
    const faceMesh = new FaceMesh({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`,
    });

    faceMesh.setOptions({
      maxNumFaces: 1,
      refineLandmarks: true,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    const hands = new Hands({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
    });

    hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.5,
      minTrackingConfidence: 0.5,
    });

    let camera: cam.Camera | null = null;
    let isDestroyed = false;

    let lastFaceResults: FaceResults | null = null;
    let lastHandResults: HandResults | null = null;

    faceMesh.onResults((results) => {
      if (isDestroyed) return;
      lastFaceResults = results;
      if (lastHandResults) onResults(lastFaceResults, lastHandResults);
    });

    hands.onResults((results) => {
      if (isDestroyed) return;
      lastHandResults = results;
      if (lastFaceResults) onResults(lastFaceResults, lastHandResults);
    });

    if (webcamRef.current?.video && enabled) {
      camera = new cam.Camera(webcamRef.current.video, {
        onFrame: async () => {
          if (isDestroyed || !webcamRef.current?.video || !enabled) return;
          try {
            await faceMesh.send({ image: webcamRef.current.video });
            await hands.send({ image: webcamRef.current.video });
          } catch (error) {
            console.error("MediaPipe detection error:", error);
          }
        },
        width: 640,
        height: 480,
      });
      
      camera.start().then(() => {
        if (!isDestroyed) setIsLoaded(true);
      });
    } else {
      setIsLoaded(false);
    }

    return () => {
      isDestroyed = true;
      camera?.stop();
      faceMesh.close();
      hands.close();
    };
  }, [onResults, enabled]);

  return (
    <div className="relative rounded-2xl overflow-hidden bg-zinc-900 aspect-video shadow-2xl border-4 border-zinc-800">
      <Webcam
        ref={webcamRef}
        audio={false}
        onUserMedia={() => setError(null)}
        onUserMediaError={handleUserMediaError}
        className="absolute inset-0 w-full h-full object-cover opacity-40 grayscale"
        videoConstraints={{ width: 640, height: 480, facingMode: 'user' }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full object-cover"
        width={640}
        height={480}
      />
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/90 backdrop-blur-md p-8 text-center z-50">
          <div className="flex flex-col items-center gap-4 max-w-sm">
            <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
            <h3 className="text-white font-bold text-lg">Camera Access Required</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-6 py-2 bg-white text-zinc-900 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )}
      {!isLoaded && !error && enabled && (
        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900/80 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-emerald-500 font-mono text-sm uppercase tracking-widest">Initializing AI Models...</p>
          </div>
        </div>
      )}
      <div className="absolute top-4 left-4 flex gap-2">
        <div className="px-3 py-1 bg-black/50 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] text-white font-mono uppercase tracking-wider">Live Processing</span>
        </div>
      </div>
    </div>
  );
};
