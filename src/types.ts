export type Emotion = 'Happy' | 'Sad' | 'Angry' | 'Neutral' | 'Surprised' | 'Pain';
export type Gesture = 'Help' | 'Stop' | 'Yes' | 'No' | 'Pain' | 'Call' | 'None';

export interface AIState {
  emotion: Emotion;
  gesture: Gesture;
  confidence: number;
  timestamp: number;
}

export interface CommunicationOutput {
  text: string;
  isEmergency: boolean;
  priority: 'Low' | 'Medium' | 'High' | 'Emergency';
}

export interface BlueprintSection {
  title: string;
  content: string;
}
