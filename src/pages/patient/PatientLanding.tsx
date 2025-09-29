import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  Calendar, 
  Heart, 
  Search, 
  BarChart3, 
  MessageSquare,
  Clock,
  User,
  FileText
} from 'lucide-react';

const PatientLanding: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const quickActions = [
    {
      title: 'Find Your Therapy',
      description: 'Take our personalized assessment to discover the best Panchakarma therapy for you',
      icon: Heart,
      action: () => navigate('/dashboard/patient/recommendation'),
      color: 'bg-healing-green/10 border-healing-green/20',
      iconColor: 'text-healing-green'
    },
    {
      title: 'Schedule Appointment',
      description: 'Book your consultation or therapy session with our practitioners',
      icon: Calendar,
      action: () => navigate('/dashboard/patient/appointments'),
      color: 'bg-primary/10 border-primary/20',
      iconColor: 'text-primary'
    },
    {
      title: 'Search Therapies',
      description: 'Browse and learn about different Ayurvedic treatments and therapies',
      icon: Search,
      action: () => navigate('/dashboard/patient/therapy'),
      color: 'bg-care-orange/10 border-care-orange/20',
      iconColor: 'text-care-orange'
    }
  ];

  const dashboardActions = [
    {
      title: 'View Progress',
      description: 'Track your healing journey and therapy outcomes',
      icon: BarChart3,
      action: () => navigate('/dashboard/patient/progress'),
    },
    {
      title: 'Share Feedback',
      description: 'Provide feedback on your therapy sessions',
      icon: MessageSquare,
      action: () => navigate('/dashboard/patient/feedback'),
    },
    {
      title: 'Full Dashboard',
      description: 'Access your complete patient dashboard',
      icon: User,
      action: () => navigate('/dashboard/patient'),
    }
  ];

  const recentActivity = [
    {
      type: 'appointment',
      title: 'Upcoming Consultation',
      description: 'Dr. Michael Chen - Tomorrow at 2:00 PM',
      icon: Calendar,
      time: '1 day'
    },
    {
      type: 'progress',
      title: 'Progress Update',
      description: 'Mood improvement noted in last session',
      icon: BarChart3,
      time: '3 days'
    },
    {
      type: 'feedback',
      title: 'Session Feedback',
      description: 'Abhyanga therapy session completed',
      icon: MessageSquare,
      time: '1 week'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-wellness-purple/5 via-background to-healing-green/5">
      <div className="container mx-auto px-6 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-healing-green bg-clip-text text-transparent">
            Welcome back, {user?.name?.split(' ')[0]}
          </h1>
          <p className="text-xl text-muted-foreground">
            Continue your Ayurvedic healing journey with personalized care
          </p>
        </div>

        {/* Quick Actions */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Heart className="w-6 h-6 text-healing-green" />
            Get Started
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Card 
                key={index} 
                className={`cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${action.color}`}
                onClick={action.action}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <action.icon className={`w-8 h-8 ${action.iconColor}`} />
                    <CardTitle className="text-xl">{action.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {action.description}
                  </CardDescription>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4 border-current hover:bg-current/5"
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Dashboard & More */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <User className="w-6 h-6 text-primary" />
            Your Dashboard
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {dashboardActions.map((action, index) => (
              <Card 
                key={index} 
                className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-card/50 border-border/50"
                onClick={action.action}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <action.icon className="w-6 h-6 text-muted-foreground" />
                    <CardTitle className="text-lg">{action.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm">
                    {action.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
            <Clock className="w-6 h-6 text-wellness-purple" />
            Recent Activity
          </h2>
          <Card className="bg-card/50">
            <CardContent className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-background/50">
                    <activity.icon className="w-5 h-5 text-muted-foreground mt-1" />
                    <div className="flex-1">
                      <h3 className="font-medium">{activity.title}</h3>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                    </div>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {activity.time} ago
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PatientLanding;