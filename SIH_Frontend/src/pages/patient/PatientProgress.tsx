import React from 'react';
import { TrendingUp, Target, Award, BarChart3, Calendar, Brain } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { SimpleChart } from '../../components/ui/simple-chart';
import { Badge } from '../../components/ui/badge';

const PatientProgress: React.FC = () => {
  const progressMetrics = [
    {
      title: 'Overall Progress',
      value: 78,
      change: '+12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'bg-healing-green'
    },
    {
      title: 'Goals Achieved',
      value: 5,
      total: 8,
      change: '+2 this month',
      trend: 'up',
      icon: Target,
      color: 'bg-medical-blue'
    },
    {
      title: 'Session Attendance',
      value: 95,
      change: '+5%',
      trend: 'up',
      icon: Calendar,
      color: 'bg-wellness-purple'
    },
    {
      title: 'Wellness Score',
      value: 8.2,
      max: 10,
      change: '+0.8',
      trend: 'up',
      icon: Brain,
      color: 'bg-care-orange'
    }
  ];

  const progressData = [
    { name: 'Week 1', mood: 6, anxiety: 8, sleep: 5, focus: 6 },
    { name: 'Week 2', mood: 7, anxiety: 7, sleep: 6, focus: 7 },
    { name: 'Week 3', mood: 7, anxiety: 6, sleep: 7, focus: 7 },
    { name: 'Week 4', mood: 8, anxiety: 5, sleep: 8, focus: 8 },
    { name: 'Week 5', mood: 8, anxiety: 4, sleep: 8, focus: 8 },
    { name: 'Week 6', mood: 9, anxiety: 3, sleep: 9, focus: 9 }
  ];

  const goals = [
    {
      id: 1,
      title: 'Reduce Daily Anxiety',
      category: 'Mental Health',
      progress: 85,
      target: 'Maintain anxiety levels below 4/10',
      status: 'On Track',
      dueDate: '2024-03-15'
    },
    {
      id: 2,
      title: 'Improve Sleep Quality',
      category: 'Lifestyle',
      progress: 70,
      target: 'Sleep 7-8 hours consistently',
      status: 'In Progress',
      dueDate: '2024-03-20'
    },
    {
      id: 3,
      title: 'Social Interaction',
      category: 'Social',
      progress: 45,
      target: 'Engage in 3 social activities per week',
      status: 'Needs Attention',
      dueDate: '2024-04-01'
    },
    {
      id: 4,
      title: 'Mindfulness Practice',
      category: 'Mental Health',
      progress: 90,
      target: 'Meditate 10 minutes daily',
      status: 'Completed',
      dueDate: '2024-02-28'
    }
  ];

  const achievements = [
    {
      id: 1,
      title: 'First Month Complete',
      description: 'Completed your first month of therapy',
      date: '2024-01-15',
      icon: Award
    },
    {
      id: 2,
      title: 'Perfect Attendance',
      description: 'Attended all sessions this month',
      date: '2024-02-01',
      icon: Calendar
    },
    {
      id: 3,
      title: 'Mindfulness Master',
      description: 'Completed 30 days of meditation',
      date: '2024-02-10',
      icon: Brain
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-healing-green text-white';
      case 'On Track':
        return 'bg-medical-blue text-white';
      case 'In Progress':
        return 'bg-care-orange text-white';
      case 'Needs Attention':
        return 'bg-destructive text-destructive-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-poppins font-bold">Progress Tracking</h1>
        <p className="text-muted-foreground mt-2">
          Monitor your therapy journey and celebrate achievements
        </p>
      </div>

      {/* Progress Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {progressMetrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="card-medical hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {metric.title}
                    </p>
                    <p className="text-2xl font-bold">
                      {metric.value}{metric.max ? `/${metric.max}` : metric.total ? `/${metric.total}` : '%'}
                    </p>
                    <p className="text-sm text-healing-green">{metric.change}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${metric.color}`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Progress Chart */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5" />
            <span>Weekly Progress Trends</span>
          </CardTitle>
          <CardDescription>
            Track your mood, anxiety, sleep, and focus levels over time
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SimpleChart
            data={progressData}
            type="line"
            dataKey="mood"
            nameKey="name"
            height={300}
          />
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-medical-blue rounded-full" />
              <span className="text-sm">Mood</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-healing-green rounded-full" />
              <span className="text-sm">Anxiety</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-wellness-purple rounded-full" />
              <span className="text-sm">Sleep</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-care-orange rounded-full" />
              <span className="text-sm">Focus</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals & Achievements Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Therapy Goals */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Therapy Goals</span>
            </CardTitle>
            <CardDescription>Track progress towards your recovery milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {goals.map((goal) => (
                <div key={goal.id} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-semibold">{goal.title}</h4>
                      <p className="text-sm text-muted-foreground">{goal.category}</p>
                    </div>
                    <Badge className={getStatusColor(goal.status)}>
                      {goal.status}
                    </Badge>
                  </div>
                  <Progress value={goal.progress} className="h-2" />
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{goal.target}</span>
                    <span className="font-medium">{goal.progress}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="card-medical">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5" />
              <span>Recent Achievements</span>
            </CardTitle>
            <CardDescription>Celebrate your therapy milestones</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {achievements.map((achievement) => {
                const Icon = achievement.icon;
                return (
                  <div
                    key={achievement.id}
                    className="flex items-center space-x-4 p-4 bg-gradient-to-r from-healing-green/10 to-medical-blue/10 rounded-lg border border-healing-green/20"
                  >
                    <div className="p-2 bg-healing-green rounded-lg">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{achievement.title}</p>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{achievement.date}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientProgress;