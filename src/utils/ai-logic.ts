import { Emotion, Gesture, CommunicationOutput } from '../types';

export const fuseMultimodalInput = (emotion: Emotion, gesture: Gesture): CommunicationOutput => {
  // Emergency Triggers
  if (gesture === 'Help' || gesture === 'Pain' || emotion === 'Pain') {
    return {
      text: "EMERGENCY: Patient requires immediate assistance. Significant distress or pain detected.",
      isEmergency: true,
      priority: 'Emergency'
    };
  }

  // Contextual Fusion
  if (gesture === 'Call') {
    return {
      text: `Patient is requesting a call. Current mood: ${emotion}.`,
      isEmergency: false,
      priority: 'High'
    };
  }

  if (gesture === 'Stop') {
    return {
      text: "Patient requests to stop current activity.",
      isEmergency: false,
      priority: 'Medium'
    };
  }

  if (gesture === 'Yes') {
    return {
      text: emotion === 'Happy' ? "Patient strongly agrees and is satisfied." : "Patient agrees.",
      isEmergency: false,
      priority: 'Low'
    };
  }

  if (gesture === 'No') {
    return {
      text: emotion === 'Angry' ? "Patient strongly disagrees and is frustrated." : "Patient disagrees.",
      isEmergency: false,
      priority: 'Medium'
    };
  }

  // Default state
  if (emotion === 'Sad') {
    return {
      text: "Patient appears sad or uncomfortable. Monitoring required.",
      isEmergency: false,
      priority: 'Medium'
    };
  }

  if (emotion === 'Angry') {
    return {
      text: "Patient is showing signs of frustration.",
      isEmergency: false,
      priority: 'Medium'
    };
  }

  return {
    text: "Patient is stable and neutral.",
    isEmergency: false,
    priority: 'Low'
  };
};

export const speak = (text: string) => {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.cancel(); // Stop any current speech
    window.speechSynthesis.speak(utterance);
  }
};
