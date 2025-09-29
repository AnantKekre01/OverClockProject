import React, { useState } from 'react';
import { MessageSquare, Star, Send, ThumbsUp, AlertCircle, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';

const PatientFeedback: React.FC = () => {
  const [selectedRating, setSelectedRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');

  const feedbackHistory = [
    {
      id: 1,
      session: 'Session #12 - CBT',
      date: '2024-02-10',
      rating: 5,
      comment: 'Great session! Dr. Johnson helped me understand my thought patterns better. The breathing exercises were very effective.',
      practitioner: 'Dr. Sarah Johnson',
      status: 'Reviewed'
    },
    {
      id: 2,
      session: 'Session #11 - Individual',
      date: '2024-02-08',
      rating: 4,
      comment: 'Helpful techniques for managing anxiety. Would like more homework exercises to practice between sessions.',
      practitioner: 'Dr. Sarah Johnson',
      status: 'Reviewed'
    },
    {
      id: 3,
      session: 'Session #10 - Group Therapy',
      date: '2024-02-05',
      rating: 5,
      comment: 'Really enjoyed the group session. Hearing others\' experiences made me feel less alone.',
      practitioner: 'Dr. Michael Chen',
      status: 'Pending Review'
    },
    {
      id: 4,
      session: 'Session #9 - CBT',
      date: '2024-02-03',
      rating: 4,
      comment: 'Good progress on challenging negative thoughts. The worksheet was particularly useful.',
      practitioner: 'Dr. Sarah Johnson',
      status: 'Reviewed'
    }
  ];

  const feedbackPrompts = [
    "How did you feel during today's session?",
    "What techniques were most helpful?",
    "What would you like to focus on next time?",
    "How has your mood been since our last session?",
    "What challenges are you currently facing?"
  ];

  const handleRatingSelect = (rating: number) => {
    setSelectedRating(rating);
  };

  const handleSubmitFeedback = () => {
    // Handle feedback submission
    console.log('Submitting feedback:', { rating: selectedRating, feedback: feedbackText });
    setSelectedRating(0);
    setFeedbackText('');
  };

  const getRatingStars = (rating: number, interactive = false) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-5 w-5 ${
          index < rating
            ? 'text-warning fill-current'
            : 'text-muted-foreground'
        } ${interactive ? 'cursor-pointer hover:text-warning' : ''}`}
        onClick={interactive ? () => handleRatingSelect(index + 1) : undefined}
      />
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Reviewed':
        return 'bg-healing-green text-white';
      case 'Pending Review':
        return 'bg-care-orange text-white';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-poppins font-bold">Session Feedback</h1>
        <p className="text-muted-foreground mt-2">
          Share your thoughts and help improve your therapy experience
        </p>
      </div>

      {/* Quick Feedback Form */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5" />
            <span>Submit New Feedback</span>
          </CardTitle>
          <CardDescription>
            Rate your most recent session and share your thoughts
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Rating */}
          <div>
            <label className="text-sm font-medium mb-3 block">
              How would you rate your session?
            </label>
            <div className="flex space-x-1">
              {getRatingStars(selectedRating, true)}
            </div>
          </div>

          {/* Feedback Text */}
          <div>
            <label className="text-sm font-medium mb-3 block">
              Tell us about your experience
            </label>
            <Textarea
              placeholder="Share your thoughts about the session, what worked well, and what could be improved..."
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              className="min-h-[120px]"
            />
          </div>

          {/* Feedback Prompts */}
          <div>
            <label className="text-sm font-medium mb-3 block">
              Need inspiration? Try answering one of these:
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {feedbackPrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => setFeedbackText(prompt + '\n\n')}
                  className="text-left p-3 text-sm border border-border rounded-lg hover:bg-card-hover transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          <Button 
            onClick={handleSubmitFeedback}
            disabled={!selectedRating || !feedbackText.trim()}
            className="btn-gradient-primary w-full md:w-auto"
          >
            <Send className="mr-2 h-4 w-4" />
            Submit Feedback
          </Button>
        </CardContent>
      </Card>

      {/* Feedback History */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ThumbsUp className="h-5 w-5" />
            <span>Your Feedback History</span>
          </CardTitle>
          <CardDescription>
            Review your previous session feedback and responses
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {feedbackHistory.map((feedback) => (
              <div
                key={feedback.id}
                className="p-6 border border-border rounded-lg space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{feedback.session}</h4>
                    <p className="text-sm text-muted-foreground">
                      {feedback.practitioner} • {feedback.date}
                    </p>
                  </div>
                  <Badge className={getStatusColor(feedback.status)}>
                    {feedback.status}
                  </Badge>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">Rating:</span>
                  <div className="flex space-x-1">
                    {getRatingStars(feedback.rating)}
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <p className="text-sm leading-relaxed">"{feedback.comment}"</p>
                </div>

                {feedback.status === 'Reviewed' && (
                  <div className="flex items-start space-x-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-healing-green mt-0.5" />
                    <div>
                      <p className="font-medium text-healing-green">
                        Thank you for your feedback!
                      </p>
                      <p className="text-muted-foreground">
                        Your practitioner has reviewed your comments and will incorporate your suggestions in future sessions.
                      </p>
                    </div>
                  </div>
                )}

                {feedback.status === 'Pending Review' && (
                  <div className="flex items-start space-x-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-care-orange mt-0.5" />
                    <p className="text-muted-foreground">
                      Your feedback is being reviewed by your practitioner.
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientFeedback;