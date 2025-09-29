import React from 'react';
import { Calendar, Clock, User, MapPin, Plus, Video } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

const PatientAppointments: React.FC = () => {
  const upcomingAppointments = [
    {
      id: 1,
      date: '2024-02-15',
      time: '2:00 PM',
      practitioner: 'Dr. Sarah Johnson',
      type: 'Cognitive Behavioral Therapy',
      location: 'Room 301',
      status: 'Confirmed',
      isOnline: false
    },
    {
      id: 2,
      date: '2024-02-17',
      time: '10:00 AM',
      practitioner: 'Dr. Sarah Johnson',
      type: 'Follow-up Session',
      location: 'Video Call',
      status: 'Confirmed',
      isOnline: true
    },
    {
      id: 3,
      date: '2024-02-22',
      time: '3:30 PM',
      practitioner: 'Dr. Michael Chen',
      type: 'Group Therapy',
      location: 'Room 205',
      status: 'Pending',
      isOnline: false
    }
  ];

  const pastAppointments = [
    {
      id: 4,
      date: '2024-02-10',
      time: '2:00 PM',
      practitioner: 'Dr. Sarah Johnson',
      type: 'Individual Session',
      location: 'Room 301',
      status: 'Completed',
      rating: 5
    },
    {
      id: 5,
      date: '2024-02-08',
      time: '1:00 PM',
      practitioner: 'Dr. Sarah Johnson',
      type: 'Assessment',
      location: 'Room 301',
      status: 'Completed',
      rating: 4
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-healing-green';
      case 'Pending':
        return 'bg-care-orange';
      case 'Completed':
        return 'bg-medical-blue';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-poppins font-bold">Appointments</h1>
          <p className="text-muted-foreground mt-2">
            Manage your therapy sessions and appointments
          </p>
        </div>
        <Button className="btn-gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          Book Appointment
        </Button>
      </div>

      {/* Upcoming Appointments */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
        <div className="space-y-4">
          {upcomingAppointments.map((appointment) => (
            <Card key={appointment.id} className="card-appointment hover-lift">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col items-center space-y-1">
                      <Calendar className="h-6 w-6 text-medical-blue" />
                      <span className="text-xs text-muted-foreground">
                        {new Date(appointment.date).getDate()}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold">{formatDate(appointment.date)}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{appointment.practitioner}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {appointment.isOnline ? (
                            <Video className="h-4 w-4" />
                          ) : (
                            <MapPin className="h-4 w-4" />
                          )}
                          <span>{appointment.location}</span>
                        </div>
                      </div>
                      <p className="text-sm font-medium">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={getStatusColor(appointment.status) + ' text-white'}>
                      {appointment.status}
                    </Badge>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Reschedule
                      </Button>
                      <Button variant="default" size="sm">
                        {appointment.isOnline ? 'Join Call' : 'View Details'}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Past Appointments */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Past Appointments</h2>
        <Card className="card-medical">
          <CardHeader>
            <CardTitle>Session History</CardTitle>
            <CardDescription>Review your completed therapy sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pastAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col items-center space-y-1">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">
                        {new Date(appointment.date).getDate()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{formatDate(appointment.date)}</p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{appointment.time}</span>
                        <span>{appointment.practitioner}</span>
                      </div>
                      <p className="text-sm">{appointment.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1">
                      <span className="text-warning">{'★'.repeat(appointment.rating || 0)}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      View Notes
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PatientAppointments;