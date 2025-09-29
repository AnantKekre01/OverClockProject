import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Search, Filter, Plus, Calendar, User, Activity, Clock } from 'lucide-react';

const PatientsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for patients
  const patients = [
    {
      id: 1,
      name: 'Rahul Verma',
      avatar: '',
      age: 35,
      therapyType: 'Panchakarma',
      status: 'active',
      practitioner: 'Dr. Sharma Patel',
      lastSession: '2024-01-10',
      nextSession: '2024-01-17',
      progress: 65
    },
    {
      id: 2,
      name: 'Anjali Singh',
      avatar: '',
      age: 28,
      therapyType: 'Herbal Treatment',
      status: 'active',
      practitioner: 'Dr. Priya Mehta',
      lastSession: '2024-01-12',
      nextSession: '2024-01-19',
      progress: 40
    },
    {
      id: 3,
      name: 'Vikram Sharma',
      avatar: '',
      age: 42,
      therapyType: 'Yoga Therapy',
      status: 'completed',
      practitioner: 'Dr. Raj Kumar',
      lastSession: '2024-01-08',
      nextSession: null,
      progress: 100
    },
    {
      id: 4,
      name: 'Priya Nair',
      avatar: '',
      age: 31,
      therapyType: 'Dietary Consultation',
      status: 'on-hold',
      practitioner: 'Dr. Anita Desai',
      lastSession: '2024-01-05',
      nextSession: null,
      progress: 25
    },
    {
      id: 5,
      name: 'Amit Patel',
      avatar: '',
      age: 45,
      therapyType: 'Panchakarma',
      status: 'active',
      practitioner: 'Dr. Sharma Patel',
      lastSession: '2024-01-11',
      nextSession: '2024-01-18',
      progress: 80
    },
    {
      id: 6,
      name: 'Sunita Reddy',
      avatar: '',
      age: 38,
      therapyType: 'Herbal Treatment',
      status: 'active',
      practitioner: 'Dr. Priya Mehta',
      lastSession: '2024-01-09',
      nextSession: '2024-01-16',
      progress: 55
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-success/10 text-success';
      case 'completed': return 'bg-primary/10 text-primary';
      case 'on-hold': return 'bg-warning/10 text-warning';
      default: return 'bg-muted-foreground/10 text-muted-foreground';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-success';
    if (progress >= 50) return 'bg-primary';
    if (progress >= 25) return 'bg-warning';
    return 'bg-muted-foreground';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Patients</h1>
          <p className="text-muted-foreground mt-1">Manage patient records and treatment progress</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Patient
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.map((patient) => (
          <Card key={patient.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="space-y-4">
                {/* Patient Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={patient.avatar} />
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {patient.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold text-foreground">{patient.name}</h3>
                      <p className="text-sm text-muted-foreground">Age: {patient.age}</p>
                    </div>
                  </div>
                  <Badge className={getStatusColor(patient.status)}>
                    {patient.status}
                  </Badge>
                </div>

                {/* Therapy Info */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Therapy:</span>
                    <span className="font-medium text-foreground">{patient.therapyType}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Practitioner:</span>
                    <span className="font-medium text-foreground">{patient.practitioner}</span>
                  </div>
                </div>

                {/* Session Info */}
                <div className="space-y-2 pt-3 border-t">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Last Session:</span>
                    <span className="text-foreground">{new Date(patient.lastSession).toLocaleDateString()}</span>
                  </div>
                  {patient.nextSession && (
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Next Session:</span>
                      <span className="text-foreground">{new Date(patient.nextSession).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                {/* Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Treatment Progress</span>
                    <span className="font-medium text-foreground">{patient.progress}%</span>
                  </div>
                  <Progress value={patient.progress} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PatientsPage;