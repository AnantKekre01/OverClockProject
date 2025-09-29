import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calendar, Clock, Activity, ChevronRight, CheckCircle, PlayCircle } from 'lucide-react';

const PatientTherapy = () => {
  // Mock data for therapy programs
  const therapyPrograms = [
    {
      id: 1,
      title: 'Panchakarma Detox Program',
      description: 'Complete body detoxification and rejuvenation therapy',
      progress: 65,
      totalSessions: 12,
      completedSessions: 8,
      nextSession: '2024-01-17',
      status: 'active'
    },
    {
      id: 2,
      title: 'Herbal Medicine Course',
      description: 'Custom herbal treatments for chronic conditions',
      progress: 40,
      totalSessions: 8,
      completedSessions: 3,
      nextSession: '2024-01-19',
      status: 'active'
    },
    {
      id: 3,
      title: 'Yoga & Meditation Therapy',
      description: 'Mind-body balance through guided practices',
      progress: 100,
      totalSessions: 10,
      completedSessions: 10,
      nextSession: null,
      status: 'completed'
    }
  ];

  // Mock data for practice exercises
  const exercises = [
    {
      id: 1,
      title: 'Morning Pranayama',
      duration: '15 min',
      type: 'Breathing',
      completed: true
    },
    {
      id: 2,
      title: 'Surya Namaskar',
      duration: '20 min',
      type: 'Yoga',
      completed: true
    },
    {
      id: 3,
      title: 'Evening Meditation',
      duration: '30 min',
      type: 'Meditation',
      completed: false
    },
    {
      id: 4,
      title: 'Herbal Tea Preparation',
      duration: '10 min',
      type: 'Dietary',
      completed: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Therapy Programs</h1>
        <p className="text-muted-foreground mt-1">Track your treatment progress and daily practices</p>
      </div>

      {/* Active Programs */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Active Programs</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {therapyPrograms.map((program) => (
            <Card key={program.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">{program.title}</CardTitle>
                  <Badge 
                    variant={program.status === 'completed' ? 'default' : 'secondary'}
                    className={program.status === 'completed' ? 'bg-success/10 text-success' : ''}
                  >
                    {program.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{program.description}</p>
                
                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium text-foreground">{program.progress}%</span>
                  </div>
                  <Progress value={program.progress} className="h-2" />
                </div>

                {/* Sessions */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Sessions:</span>
                    <span className="font-medium text-foreground">
                      {program.completedSessions}/{program.totalSessions}
                    </span>
                  </div>
                  {program.nextSession && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Next:</span>
                      <span className="font-medium text-foreground">
                        {new Date(program.nextSession).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Button */}
                <Button 
                  className="w-full" 
                  variant={program.status === 'completed' ? 'outline' : 'default'}
                >
                  {program.status === 'completed' ? 'View Summary' : 'Continue'}
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Daily Practice */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Today's Practice</h2>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {exercises.map((exercise) => (
                <div 
                  key={exercise.id} 
                  className="flex items-center justify-between p-4 rounded-lg border hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-full ${exercise.completed ? 'bg-success/10' : 'bg-muted'}`}>
                      {exercise.completed ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : (
                        <PlayCircle className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-foreground">{exercise.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {exercise.duration}
                        </span>
                        <Badge variant="outline" className="text-xs">
                          {exercise.type}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant={exercise.completed ? 'outline' : 'default'}
                  >
                    {exercise.completed ? 'Review' : 'Start'}
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientTherapy;