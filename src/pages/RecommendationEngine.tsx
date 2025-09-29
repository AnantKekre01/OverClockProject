import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Sparkles, Heart, Brain, Leaf, Send, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

interface Question {
  id: string;
  question: string;
  options: Array<{ text: string; dosha: 'vata' | 'pitta' | 'kapha' | 'neutral' }>;
  category: 'age' | 'body' | 'digestion' | 'energy' | 'emotions' | 'lifestyle' | 'health' | 'safety' | 'goals';
}

interface Recommendation {
  therapy: string;
  confidence: number;
  reasons: string[];
  description: string;
  benefits: string[];
  dominantDosha: string;
}

const questions: Question[] = [
  {
    id: 'ageGroup',
    question: 'What is your age group?',
    options: [
     
      { text: '18–30 years', dosha: 'pitta' },
      { text: '31–50 years', dosha: 'pitta' },
      { text: '51–65 years', dosha: 'vata' },
      { text: 'Above 65 years', dosha: 'vata' }
    ],
    category: 'age'
  },
  {
    id: 'bodyFrame',
    question: 'How would you describe your body frame?',
    options: [
      { text: 'Thin, light, difficulty gaining weight', dosha: 'vata' },
      { text: 'Medium build, muscular', dosha: 'pitta' },
      { text: 'Large, heavy, gains weight easily', dosha: 'kapha' }
    ],
    category: 'body'
  },
  {
    id: 'skinType',
    question: 'What best describes your skin?',
    options: [
      { text: 'Dry, rough, thin', dosha: 'vata' },
      { text: 'Warm, sensitive, reddish, acne-prone', dosha: 'pitta' },
      { text: 'Smooth, pale, oily', dosha: 'kapha' }
    ],
    category: 'body'
  },
  {
    id: 'hairType',
    question: 'Your hair type is mostly:',
    options: [
      { text: 'Dry, thin, curly', dosha: 'vata' },
      { text: 'Soft, fine, early greying or balding', dosha: 'pitta' },
      { text: 'Thick, oily, wavy', dosha: 'kapha' }
    ],
    category: 'body'
  },
  {
    id: 'appetite',
    question: 'How is your appetite usually?',
    options: [
      { text: 'Irregular, variable', dosha: 'vata' },
      { text: 'Strong, can\'t skip meals', dosha: 'pitta' },
      { text: 'Mild, slow but steady', dosha: 'kapha' }
    ],
    category: 'digestion'
  },
  {
    id: 'afterMeals',
    question: 'After meals, you often feel:',
    options: [
      { text: 'Gas, constipation, bloating', dosha: 'vata' },
      { text: 'Acidity, burning, loose stools', dosha: 'pitta' },
      { text: 'Heaviness, sleepiness', dosha: 'kapha' }
    ],
    category: 'digestion'
  },
  {
    id: 'energyLevels',
    question: 'Your energy levels are usually:',
    options: [
      { text: 'Variable, get tired quickly', dosha: 'vata' },
      { text: 'Strong and active', dosha: 'pitta' },
      { text: 'Good but tend to feel lazy', dosha: 'kapha' }
    ],
    category: 'energy'
  },
  {
    id: 'sleepPattern',
    question: 'Your sleep pattern is:',
    options: [
      { text: 'Light, disturbed, difficulty falling asleep', dosha: 'vata' },
      { text: 'Moderate, sometimes disturbed', dosha: 'pitta' },
      { text: 'Deep, prolonged, heavy', dosha: 'kapha' }
    ],
    category: 'energy'
  },
  {
    id: 'emotionalNature',
    question: 'Your general emotional nature is:',
    options: [
      { text: 'Anxious, restless, quick to worry', dosha: 'vata' },
      { text: 'Irritable, driven, perfectionist', dosha: 'pitta' },
      { text: 'Calm, stable, slow to anger', dosha: 'kapha' }
    ],
    category: 'emotions'
  },
  {
    id: 'stressResponse',
    question: 'In stress, you usually:',
    options: [
      { text: 'Get nervous and overthink', dosha: 'vata' },
      { text: 'Get angry or frustrated', dosha: 'pitta' },
      { text: 'Avoid confrontation, withdraw', dosha: 'kapha' }
    ],
    category: 'emotions'
  },
  {
    id: 'weatherPreference',
    question: 'Which weather do you prefer?',
    options: [
      { text: 'Warmth, dislike cold', dosha: 'vata' },
      { text: 'Coolness, dislike heat', dosha: 'pitta' },
      { text: 'Comfortable in most climates', dosha: 'kapha' }
    ],
    category: 'lifestyle'
  },
  {
    id: 'lifeStyle',
    question: 'Your pace of life is:',
    options: [
      { text: 'Fast, hurried, multitasking', dosha: 'vata' },
      { text: 'Focused, purposeful, productive', dosha: 'pitta' },
      { text: 'Steady, relaxed, routine-bound', dosha: 'kapha' }
    ],
    category: 'lifestyle'
  },
  {
    id: 'healthSymptoms',
    question: 'Do you often experience any of these? (choose any)',
    options: [
      { text: 'Severe pain / fatigue / dizziness', dosha: 'vata' },
      { text: 'Mild but persistent symptoms', dosha: 'pitta' },
      { text: 'No major symptoms', dosha: 'kapha' }
    ],
    category: 'health'
  },
  {
    id: 'longTermConditions',
    question: 'Do you have any long-term conditions?',
    options: [
      { text: 'None', dosha: 'kapha' },
      { text: 'Diabetes / BP / Thyroid (mild risk)', dosha: 'pitta' },
      { text: 'Heart disease / Kidney / Other serious illness (high risk)', dosha: 'vata' }
    ],
    category: 'health'
  },
  {
    id: 'specialConditions',
    question: 'Are you currently pregnant, breastfeeding, or under 12 years / over 65 years?',
    options: [
      { text: 'Yes', dosha: 'neutral' },
      { text: 'No', dosha: 'neutral' }
    ],
    category: 'safety'
  },
  {
    id: 'mainGoal',
    question: 'What is your main goal for Panchakarma?',
    options: [
      { text: 'General wellness / detox', dosha: 'kapha' },
      { text: 'Stress relief & mental clarity', dosha: 'vata' },
      { text: 'Relief from a specific health issue', dosha: 'pitta' },
      { text: 'Weight management', dosha: 'kapha' }
    ],
    category: 'goals'
  }
];

const RecommendationEngine = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null);
  const [chatMode, setChatMode] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: 'user' | 'assistant', content: string}>>([]);

  const analyzeAnswers = (): Recommendation => {
    const doshaScores = { vata: 0, pitta: 0, kapha: 0 };
    
    // Count dosha scores from all answers
    Object.keys(answers).forEach(questionId => {
      const question = questions.find(q => q.id === questionId);
      const selectedOption = question?.options.find(opt => opt.text === answers[questionId]);
      if (selectedOption) {
        doshaScores[selectedOption.dosha]++;
      }
    });

    // Determine dominant dosha
    const sortedDoshas = Object.entries(doshaScores).sort(([,a], [,b]) => b - a);
    const dominantDosha = sortedDoshas[0][0];
    const dominantScore = sortedDoshas[0][1];
    const secondDosha = sortedDoshas[1][0];
    const secondScore = sortedDoshas[1][1];
    
    // Check if balanced (tridoshic)
    const isBalanced = Math.abs(dominantScore - secondScore) <= 1;
    
    let recommendedTherapy: string;
    let confidence: number;
    
    if (isBalanced) {
      // Tridoshic - recommend gentle therapies
      recommendedTherapy = 'Abhyanga & Shirodhara';
      confidence = 75;
    } else {
      // Single dosha dominant
      if (dominantDosha === 'vata') {
        recommendedTherapy = dominantScore >= 7 ? 'Basti' : 'Virechana (Mild)';
        confidence = Math.min(95, 65 + (dominantScore * 4));
      } else if (dominantDosha === 'pitta') {
        recommendedTherapy = dominantScore >= 7 ? 'Virechana' : 'Raktamokshana';
        confidence = Math.min(95, 65 + (dominantScore * 4));
      } else {
        recommendedTherapy = dominantScore >= 7 ? 'Vamana' : 'Nasya';
        confidence = Math.min(95, 65 + (dominantScore * 4));
      }
    }

    const therapyInfo = {
      'Basti': {
        description: 'Medicated enema therapy that cleanses the colon and balances Vata dosha',
        benefits: ['Treats nervous system disorders', 'Improves joint health', 'Better sleep quality', 'Reduces anxiety and stress']
      },
      'Virechana': {
        description: 'Therapeutic purgation that purifies the liver and small intestine',
        benefits: ['Treats digestive disorders', 'Balances Pitta dosha', 'Improves metabolism', 'Reduces inflammation']
      },
      'Virechana (Mild)': {
        description: 'Gentle therapeutic cleansing for mild Vata imbalances',
        benefits: ['Mild detoxification', 'Improves digestion', 'Balances Vata gently', 'Enhances energy']
      },
      'Vamana': {
        description: 'Therapeutic emesis that cleanses the upper respiratory tract and stomach',
        benefits: ['Treats respiratory disorders', 'Reduces Kapha imbalances', 'Improves breathing', 'Clears congestion']
      },
      'Nasya': {
        description: 'Nasal therapy using medicated oils to clear the head and sinuses',
        benefits: ['Treats sinus conditions', 'Improves mental clarity', 'Reduces headaches', 'Enhances focus']
      },
      'Raktamokshana': {
        description: 'Blood purification therapy for treating chronic skin and inflammatory conditions',
        benefits: ['Treats skin disorders', 'Purifies blood', 'Reduces inflammation', 'Improves complexion']
      },
      'Abhyanga & Shirodhara': {
        description: 'Gentle oil massage and head therapy for balanced constitution',
        benefits: ['Promotes relaxation', 'Balances all doshas', 'Improves circulation', 'Enhances mental peace']
      }
    };

    const reasons = [
      `Your ${dominantDosha.toUpperCase()} dosha is dominant (${dominantScore}/${questions.length} responses)`,
      `This therapy specifically addresses ${dominantDosha} imbalances`,
      isBalanced ? 'Your constitution shows balanced doshas, requiring gentle therapy' : `Secondary ${secondDosha.toUpperCase()} influence (${secondScore} responses) also considered`
    ];

    return {
      therapy: recommendedTherapy,
      confidence,
      reasons,
      description: therapyInfo[recommendedTherapy as keyof typeof therapyInfo].description,
      benefits: therapyInfo[recommendedTherapy as keyof typeof therapyInfo].benefits,
      dominantDosha: isBalanced ? 'Tridoshic (Balanced)' : dominantDosha.toUpperCase()
    };
  };

  const handleAnswerSelect = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questions[currentQuestion].id]: value
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      const result = analyzeAnswers();
      setRecommendation(result);
      setShowResults(true);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const resetAssessment = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
    setRecommendation(null);
    setChatMode(false);
    setChatHistory([]);
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newUserMessage = { role: 'user' as const, content: chatInput };
    const botResponse = generateBotResponse(chatInput);
    
    setChatHistory(prev => [...prev, newUserMessage, { role: 'assistant', content: botResponse }]);
    setChatInput('');
  };

  const generateBotResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('vamana')) {
      return 'Vamana is therapeutic emesis that cleanses the upper respiratory tract and stomach. It\'s excellent for treating Kapha-related disorders like asthma, allergies, and respiratory congestion. The treatment involves controlled vomiting using herbal preparations.';
    }
    
    if (lowerInput.includes('virechana')) {
      return 'Virechana is therapeutic purgation that purifies the liver and small intestine. It\'s ideal for Pitta disorders, inflammatory diseases, and digestive issues. This treatment uses herbal medicines to induce controlled bowel movements.';
    }
    
    if (lowerInput.includes('basti')) {
      return 'Basti is considered the most important Panchakarma therapy. It involves medicated enemas that cleanse the colon and balance Vata dosha. It\'s excellent for nervous system disorders, joint problems, and chronic fatigue.';
    }
    
    if (lowerInput.includes('nasya')) {
      return 'Nasya involves administering medicated oils through the nasal passages. It\'s perfect for treating sinus conditions, headaches, and enhancing mental clarity. This therapy directly affects the head and neck region.';
    }
    
    if (lowerInput.includes('raktamokshana')) {
      return 'Raktamokshana is blood purification therapy used for chronic skin conditions and inflammatory diseases. It involves various methods to cleanse and purify the blood, promoting better circulation and healing.';
    }
    
    if (lowerInput.includes('recommend') || lowerInput.includes('suggest')) {
      return recommendation 
        ? `Based on your assessment, I recommend ${recommendation.therapy} therapy with ${recommendation.confidence}% confidence. This therapy is ideal for your specific needs and symptoms.`
        : 'Please complete the assessment first to get personalized recommendations for your Panchakarma therapy.';
    }
    
    return 'I can help you learn more about the five Panchakarma therapies: Vamana, Virechana, Basti, Nasya, and Raktamokshana. Feel free to ask about any specific therapy or how they might benefit your health concerns.';
  };

  if (showResults && recommendation) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-4xl mx-auto">
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>

          <div className="text-center mb-8">
            <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-4xl font-bold text-foreground mb-2">Your Personalized Recommendation</h1>
            <p className="text-muted-foreground">Based on your responses, here's the best Panchakarma therapy for you</p>
          </div>

          <Card className="p-8 mb-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-primary mb-2">{recommendation.therapy}</h2>
              <div className="flex items-center justify-center space-x-4 mb-4">
                <div className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-primary" />
                  <span className="text-lg font-medium">{recommendation.confidence}% Match</span>
                </div>
                <div className="text-sm text-muted-foreground">
                  Dominant Dosha: <span className="font-medium text-primary">{recommendation.dominantDosha}</span>
                </div>
              </div>
              <p className="text-muted-foreground text-lg">{recommendation.description}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <Brain className="mr-2 h-5 w-5 text-primary" />
                  Why This Therapy?
                </h3>
                <ul className="space-y-2">
                  {recommendation.reasons.map((reason, index) => (
                    <li key={index} className="text-muted-foreground flex items-start">
                      <Leaf className="mr-2 h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 flex items-center">
                  <Sparkles className="mr-2 h-5 w-5 text-primary" />
                  Key Benefits
                </h3>
                <ul className="space-y-2">
                  {recommendation.benefits.map((benefit, index) => (
                    <li key={index} className="text-muted-foreground flex items-start">
                      <Leaf className="mr-2 h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Separator className="my-6" />

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login">
                <Button size="lg" className="px-8">
                  Schedule Consultation
                </Button>
              </Link>
              <Button variant="outline" size="lg" onClick={resetAssessment} className="px-8">
                <RotateCcw className="mr-2 h-4 w-4" />
                Take Assessment Again
              </Button>
              <Button variant="outline" size="lg" onClick={() => setChatMode(true)} className="px-8">
                Ask Questions
              </Button>
            </div>
          </Card>

          {chatMode && (
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Ask About Your Recommended Therapy</h3>
              
              <div className="h-64 overflow-y-auto mb-4 p-4 bg-muted/30 rounded-lg">
                {chatHistory.length === 0 ? (
                  <p className="text-muted-foreground text-center">Ask me anything about {recommendation.therapy} or other Panchakarma therapies!</p>
                ) : (
                  chatHistory.map((message, index) => (
                    <div key={index} className={`mb-3 ${message.role === 'user' ? 'text-right' : 'text-left'}`}>
                      <div className={`inline-block p-3 rounded-lg max-w-xs ${
                        message.role === 'user' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-card text-card-foreground'
                      }`}>
                        {message.content}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleChatSubmit} className="flex space-x-2">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about Panchakarma therapies..."
                  className="flex-1"
                />
                <Button type="submit" size="icon">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </Card>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto">
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">🌿 Panchakarma Recommendation Questionnaire</h1>
          <p className="text-muted-foreground">Discover your Ayurvedic constitution and ideal Panchakarma therapy</p>
        </div>

        <Card className="p-8">
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-muted-foreground">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-muted-foreground">
                {Math.round(((currentQuestion + 1) / questions.length) * 100)}% Complete
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-6">{questions[currentQuestion].question}</h2>
            
            <RadioGroup
              value={answers[questions[currentQuestion].id] || ''}
              onValueChange={handleAnswerSelect}
            >
              {questions[currentQuestion].options.map((option, index) => (
                <div key={index} className="flex items-center space-x-3 p-4 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-primary/20">
                  <RadioGroupItem value={option.text} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="cursor-pointer flex-1 text-base leading-relaxed">
                    {option.text}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            
            <Button
              onClick={nextQuestion}
              disabled={!answers[questions[currentQuestion].id]}
              className="min-w-[120px]"
            >
              {currentQuestion === questions.length - 1 ? 'Get Results' : 'Next'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default RecommendationEngine;