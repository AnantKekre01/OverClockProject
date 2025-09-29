import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { MessageCircle, Mic, MicOff, Send, X, Volume2, VolumeX } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const dailyAffirmations = [
  "Today, your body is healing and becoming stronger with each breath you take.",
  "You are worthy of complete wellness and profound peace.",
  "Your journey to healing begins with self-compassion and gentle care.",
  "Every moment is an opportunity for your body to restore its natural balance.",
  "You are surrounded by healing energy and the wisdom of ancient traditions.",
  "Your mind is calm, your body is healing, and your spirit is at peace.",
  "Today brings new opportunities for wellness and inner harmony.",
  "You have the strength within you to overcome any health challenge.",
  "Your body knows how to heal itself, and you trust this natural process.",
  "Each day, you are becoming more aligned with your highest state of health."
];

const VoiceChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasShownAffirmation, setHasShownAffirmation] = useState(false);
  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      try {
        recognitionRef.current = new SpeechRecognitionClass();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        handleSendMessage(transcript);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        toast({
          title: "Voice Recognition Error",
          description: "Please try speaking again or use text input.",
          variant: "destructive"
        });
      };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      } catch (error) {
        console.warn('Speech recognition not available:', error);
      }
    }
  }, []);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Show daily affirmation when chat opens
  useEffect(() => {
    if (isOpen && !hasShownAffirmation) {
      const todayAffirmation = dailyAffirmations[new Date().getDate() % dailyAffirmations.length];
      const affirmationMessage: Message = {
        id: Date.now().toString(),
        type: 'bot',
        content: `🌸 Your Daily Affirmation 🌸\n\n${todayAffirmation}\n\nHow can I assist you with your wellness journey today?`,
        timestamp: new Date()
      };
      setMessages([affirmationMessage]);
      setHasShownAffirmation(true);
      speakText(affirmationMessage.content);
    }
  }, [isOpen, hasShownAffirmation]);

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      // Clean text for speech (remove emojis and formatting)
      const cleanText = text.replace(/🌸/g, '').replace(/\n\n/g, '. ');
      
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 0.9;
      utterance.pitch = 1;
      utterance.volume = 0.8;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);
      
      synthesisRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    }
  };

  const generateBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('panchakarma') || input.includes('treatment')) {
      return "Panchakarma is a comprehensive Ayurvedic detoxification program. The five therapies - Vamana, Virechana, Basti, Nasya, and Raktamokshana - work together to cleanse toxins and restore balance. Would you like to know more about a specific therapy?";
    }
    
    if (input.includes('vamana')) {
      return "Vamana is therapeutic emesis that cleanses the upper respiratory tract and stomach. It's particularly effective for Kapha-related disorders like asthma, allergies, and congestion. This therapy should always be performed under expert supervision.";
    }
    
    if (input.includes('virechana')) {
      return "Virechana is therapeutic purgation that cleanses the small intestine and liver. It's excellent for Pitta disorders like skin conditions, liver issues, and inflammatory conditions. The process involves gentle herbal laxatives.";
    }
    
    if (input.includes('basti')) {
      return "Basti is medicated enema therapy, considered the most important Panchakarma treatment. It cleanses the colon and balances Vata dosha, helping with nervous system disorders, joint pain, and digestive issues.";
    }
    
    if (input.includes('nasya')) {
      return "Nasya is nasal therapy involving medicated oils or powders administered through the nostrils. It's excellent for sinus issues, headaches, mental clarity, and respiratory conditions affecting the head and neck region.";
    }
    
    if (input.includes('raktamokshana') || input.includes('blood')) {
      return "Raktamokshana is blood cleansing therapy that purifies the blood and treats various skin conditions, blood disorders, and inflammatory conditions. Modern applications use safe, sterile techniques under medical supervision.";
    }
    
    if (input.includes('stress') || input.includes('anxiety')) {
      return "Ayurveda views stress as a Vata imbalance. I recommend gentle yoga, meditation, warm oil massage (Abhyanga), and herbs like Ashwagandha. Panchakarma treatments, especially Basti and Nasya, can be very calming for the nervous system.";
    }
    
    if (input.includes('diet') || input.includes('food')) {
      return "According to Ayurveda, food should be fresh, warm, and suited to your constitution (Prakriti) and current imbalance (Vikriti). During Panchakarma, a simple, easily digestible diet supports the detoxification process. Would you like specific dietary recommendations?";
    }
    
    if (input.includes('pain') || input.includes('joint')) {
      return "Joint pain often indicates Vata imbalance or accumulation of toxins (Ama). Panchakarma, especially Basti therapy, combined with warm oil treatments and specific yoga practices can provide significant relief. Consider consulting our practitioners for a personalized treatment plan.";
    }
    
    return "Thank you for your question. Ayurveda offers holistic approaches to wellness through diet, lifestyle, herbal medicines, and therapies like Panchakarma. For specific health concerns, I recommend consulting with our qualified Ayurvedic practitioners who can provide personalized guidance based on your constitution and current health status.";
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: messageText,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Generate and add bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(messageText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      speakText(botResponse);
    }, 500);
  };

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    } else {
      toast({
        title: "Voice Recognition Unavailable",
        description: "Please use text input instead.",
        variant: "destructive"
      });
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          size="lg"
          className="rounded-full w-16 h-16 shadow-strong hover:shadow-glow btn-gradient-primary animate-pulse-gentle"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-96 h-[32rem]">
      <Card className="chat-widget h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border/50">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse-gentle" />
            <h3 className="font-semibold text-foreground">Wellness Assistant</h3>
          </div>
          <div className="flex items-center space-x-2">
            {isPlaying && (
              <Button
                variant="ghost"
                size="sm"
                onClick={stopSpeaking}
                className="text-muted-foreground hover:text-foreground"
              >
                <VolumeX className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsOpen(false);
                stopSpeaking();
                stopListening();
              }}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'chat-message text-foreground'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.content}</p>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="border-t border-border/50 p-4">
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <Textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                placeholder="Ask about Panchakarma treatments..."
                className="min-h-[40px] max-h-20 resize-none"
                rows={1}
              />
            </div>
            <div className="flex flex-col space-y-1">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleListening}
                disabled={isPlaying}
                className={`${isListening ? 'voice-indicator bg-primary/20 border-primary' : ''}`}
              >
                {isListening ? (
                  <MicOff className="h-4 w-4" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </Button>
              <Button
                size="sm"
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim() || isPlaying}
                className="btn-gradient-primary"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default VoiceChatBot;