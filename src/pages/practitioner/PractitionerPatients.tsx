import React, { useState } from 'react';
import { Users, Search, Plus, Phone, Mail, Calendar, FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Avatar } from '../../components/ui/avatar';
 
const PractitionerPatients: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
 
  // Indianized patient data with Panchakarma therapies
  const patients = [
    {
      id: '1',
      name: 'Anjali Sharma',
      email: 'anjali.sharma@email.com',
      phone: '+91 98765 43210',
      age: 29,
      status: 'pending',
      lastSession: '2024-01-15',
      nextSession: '2024-01-22',
      therapyType: 'Nasya',
      sessionCount: 10,
      avatar: null,
      priority: 9
    },
    {
      id: '2',
      name: 'Rohan Mehta',
      email: 'rohan.mehta@email.com',
      phone: '+91 91234 56789',
      age: 35,
      status: 'pending',
      lastSession: '2024-01-14',
      nextSession: '2024-01-21',
      therapyType: 'Raktamokshana',
      sessionCount: 7,
      avatar: null,
      priority: 7
    },
    {
      id: '3',
      name: 'Priya Nair',
      email: 'priya.nair@email.com',
      phone: '+91 99876 54321',
      age: 41,
      status: 'pending',
      lastSession: '2024-01-10',
      nextSession: '2024-01-24',
      therapyType: 'Vamana',
      sessionCount: 12,
      avatar: null,
      priority: 8
    },
    {
      id: '4',
      name: 'Arjun Verma',
      email: 'arjun.verma@email.com',
      phone: '+91 90123 45678',
      age: 32,
      status: 'pending',
      lastSession: '2024-01-16',
      nextSession: '2024-01-23',
      therapyType: 'Basti',
      sessionCount: 5,
      avatar: null,
      priority: 5
    },
    {
      id: '5',
      name: 'Sneha Iyer',
      email: 'sneha.iyer@email.com',
      phone: '+91 93456 78901',
      age: 37,
      status: 'pending',
      lastSession: '2024-01-12',
      nextSession: '2024-01-20',
      therapyType: 'Virechana',
      sessionCount: 9,
      avatar: null,
      priority: 6
    }
  ];
 
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );
 
  // Sort by priority descending (highest urgency first)
  const sortedPatients = [...filteredPatients].sort((a, b) => b.priority - a.priority);
 
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      case 'inactive': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };
 
  const getUrgencyBadge = (priority: number) => {
    if (priority >= 8) return <Badge className="bg-red-100 text-red-700 border-red-200">High</Badge>;
    if (priority >= 5) return <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">Medium</Badge>;
    return <Badge className="bg-green-100 text-green-700 border-green-200">Low</Badge>;
  };
 
  return (
<div className="space-y-6 animate-fade-in">
      {/* Header */}
<div className="flex items-center justify-between">
<div>
<h1 className="text-3xl font-poppins font-bold">Prioritized Patient List</h1>
<p className="text-muted-foreground mt-2">
            Ranked by urgency (1 = most urgent)
</p>
</div>
<Button className="btn-gradient-primary">
<Plus className="mr-2 h-4 w-4" />
          Add Patient
</Button>
</div>
 
      {/* Search */}
<div className="flex items-center space-x-4">
<div className="relative flex-1 max-w-md">
<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
<Input
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
</div>
</div>
 
      {/* Patients List */}
<Card className="card-medical">
<CardHeader>
<CardTitle className="flex items-center space-x-2">
<Users className="h-5 w-5" />
<span>Ranked Patient List</span>
</CardTitle>
<CardDescription>
            Highest urgency patients appear first
</CardDescription>
</CardHeader>
<CardContent>
<div className="space-y-4">
            {sortedPatients.map((patient, index) => (
<div
                key={patient.id}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-card-hover transition-colors"
>
<div className="flex items-center space-x-4">
                  {/* Avatar shows rank number */}
<Avatar className="h-12 w-12 flex items-center justify-center bg-medical-blue/10 text-medical-blue font-bold">
                    {index + 1}
</Avatar>
 
                  <div className="space-y-1">
<div className="flex items-center space-x-2">
<h3 className="font-semibold">{patient.name}</h3>
<Badge className={getStatusColor(patient.status)}>
                        {patient.status}
</Badge>
                      {getUrgencyBadge(patient.priority)}
</div>
<div className="flex items-center space-x-4 text-sm text-muted-foreground">
<div className="flex items-center space-x-1">
<Mail className="h-3 w-3" />
<span>{patient.email}</span>
</div>
<div className="flex items-center space-x-1">
<Phone className="h-3 w-3" />
<span>{patient.phone}</span>
</div>
</div>
</div>
</div>
 
                <div className="flex items-center space-x-4">
<div className="text-right text-sm">
<p className="font-medium">Next: {patient.nextSession}</p>
<p className="text-muted-foreground">{patient.sessionCount} sessions</p>
</div>
 
                  <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                    {patient.therapyType}
</Badge>
 
                  <div className="flex space-x-2">
<Button variant="outline" size="sm">
                      View Profile
</Button>
<Button variant="outline" size="sm">
                      Schedule
</Button>
</div>
</div>
</div>
            ))}
</div>
</CardContent>
</Card>
</div>
  );
};
 
export default PractitionerPatients;