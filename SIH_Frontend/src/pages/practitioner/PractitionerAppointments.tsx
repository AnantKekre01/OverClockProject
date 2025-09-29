import React, { useState } from 'react';
import { Calendar, Clock, Plus, Search, Filter, MapPin, User } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

const PractitionerAppointments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Mock appointments data
  const appointments = [
    {
      id: '1',
      patientName: 'Sarah Mitchell',
      date: '2024-01-22',
      time: '09:00',
      duration: 50,
      type: 'CBT Session',
      status: 'confirmed',
      room: 'Room 301',
      notes: 'Follow-up on anxiety management techniques'
    },
    {
      id: '2',
      patientName: 'Michael Rodriguez',
      date: '2024-01-22',
      time: '10:30',
      duration: 60,
      type: 'Family Therapy',
      status: 'confirmed',
      room: 'Room 205',
      notes: 'Joint session with spouse'
    },
    {
      id: '3',
      patientName: 'Lisa Johnson',
      date: '2024-01-23',
      time: '14:00',
      duration: 50,
      type: 'Psychodynamic',
      status: 'pending',
      room: 'Room 301',
      notes: 'Exploring childhood trauma'
    },
    {
      id: '4',
      patientName: 'David Kim',
      date: '2024-01-23',
      time: '15:30',
      duration: 50,
      type: 'Individual Therapy',
      status: 'confirmed',
      room: 'Room 102',
      notes: 'Career transition counseling'
    },
    {
      id: '5',
      patientName: 'Emma Wilson',
      date: '2024-01-24',
      time: '11:00',
      duration: 45,
      type: 'CBT Session',
      status: 'rescheduled',
      room: 'Room 301',
      notes: 'Depression treatment session'
    }
  ];

  const filteredAppointments = appointments.filter(appointment => {
    const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'rescheduled': return 'bg-care-orange text-white';
      case 'cancelled': return 'bg-error text-error-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getTypeColor = (type: string) => {
    if (type.includes('CBT')) return 'bg-medical-blue/10 text-medical-blue border-medical-blue/20';
    if (type.includes('Family')) return 'bg-healing-green/10 text-healing-green border-healing-green/20';
    if (type.includes('Psychodynamic')) return 'bg-wellness-purple/10 text-wellness-purple border-wellness-purple/20';
    return 'bg-care-orange/10 text-care-orange border-care-orange/20';
  };

  const todayAppointments = filteredAppointments.filter(apt => apt.date === '2024-01-22');
  const upcomingAppointments = filteredAppointments.filter(apt => apt.date > '2024-01-22');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-poppins font-bold">My Appointments</h1>
          <p className="text-muted-foreground mt-2">
            Manage your therapy sessions and patient appointments
          </p>
        </div>
        <Button className="btn-gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          Schedule Appointment
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="confirmed">Confirmed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="rescheduled">Rescheduled</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Today's Appointments */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Today's Appointments</span>
            <Badge variant="secondary">{todayAppointments.length}</Badge>
          </CardTitle>
          <CardDescription>
            Your scheduled sessions for today
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {todayAppointments.length === 0 ? (
              <p className="text-muted-foreground py-8 text-center">No appointments scheduled for today</p>
            ) : (
              todayAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-card-hover transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-medical-blue">{appointment.time}</div>
                      <div className="text-xs text-muted-foreground">{appointment.duration}min</div>
                    </div>
                    <div className="h-10 w-px bg-border" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-semibold">{appointment.patientName}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3" />
                        <span>{appointment.room}</span>
                      </div>
                      {appointment.notes && (
                        <p className="text-sm text-muted-foreground mt-1">{appointment.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={getTypeColor(appointment.type)}>
                      {appointment.type}
                    </Badge>
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm">
                        Start Session
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Appointments */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5" />
            <span>Upcoming Appointments</span>
            <Badge variant="secondary">{upcomingAppointments.length}</Badge>
          </CardTitle>
          <CardDescription>
            Your scheduled sessions for the next few days
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingAppointments.length === 0 ? (
              <p className="text-muted-foreground py-8 text-center">No upcoming appointments</p>
            ) : (
              upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-card-hover transition-colors"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-center min-w-20">
                      <div className="text-sm font-semibold">{appointment.date}</div>
                      <div className="text-lg font-bold text-medical-blue">{appointment.time}</div>
                      <div className="text-xs text-muted-foreground">{appointment.duration}min</div>
                    </div>
                    <div className="h-12 w-px bg-border" />
                    <div>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="font-semibold">{appointment.patientName}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3" />
                        <span>{appointment.room}</span>
                      </div>
                      {appointment.notes && (
                        <p className="text-sm text-muted-foreground mt-1">{appointment.notes}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Badge className={getTypeColor(appointment.type)}>
                      {appointment.type}
                    </Badge>
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Reschedule
                      </Button>
                      <Button variant="outline" size="sm">
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PractitionerAppointments;