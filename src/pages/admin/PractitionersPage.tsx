import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Search, Filter, Plus, Mail, Phone, Calendar, Users } from 'lucide-react';

const PractitionersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data for practitioners
  const practitioners = [
    {
      id: 1,
      name: 'Dr. Sharma Patel',
      specialization: 'Panchakarma Therapy',
      avatar: '',
      status: 'active',
      patients: 24,
      email: 'sharma.patel@clinic.com',
      phone: '+91 98765 43210',
      joinDate: '2023-01-15'
    },
    {
      id: 2,
      name: 'Dr. Priya Mehta',
      specialization: 'Herbal Medicine',
      avatar: '',
      status: 'active',
      patients: 31,
      email: 'priya.mehta@clinic.com',
      phone: '+91 98765 43211',
      joinDate: '2023-03-20'
    },
    {
      id: 3,
      name: 'Dr. Raj Kumar',
      specialization: 'Yoga Therapy',
      avatar: '',
      status: 'on-leave',
      patients: 18,
      email: 'raj.kumar@clinic.com',
      phone: '+91 98765 43212',
      joinDate: '2022-11-10'
    },
    {
      id: 4,
      name: 'Dr. Anita Desai',
      specialization: 'Dietary Consultation',
      avatar: '',
      status: 'active',
      patients: 42,
      email: 'anita.desai@clinic.com',
      phone: '+91 98765 43213',
      joinDate: '2022-08-05'
    }
  ];

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-success/10 text-success';
      case 'on-leave': return 'bg-warning/10 text-warning';
      case 'inactive': return 'bg-muted-foreground/10 text-muted-foreground';
      default: return 'bg-muted-foreground/10 text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Practitioners</h1>
          <p className="text-muted-foreground mt-1">Manage healthcare practitioners and their schedules</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Practitioner
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search practitioners..."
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

      {/* Practitioners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {practitioners.map((practitioner) => (
          <Card key={practitioner.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-4">
                {/* Avatar */}
                <Avatar className="h-20 w-20">
                  <AvatarImage src={practitioner.avatar} />
                  <AvatarFallback className="bg-primary/10 text-primary text-lg">
                    {practitioner.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>

                {/* Name and Specialization */}
                <div>
                  <h3 className="font-semibold text-foreground">{practitioner.name}</h3>
                  <p className="text-sm text-muted-foreground">{practitioner.specialization}</p>
                </div>

                {/* Status Badge */}
                <Badge className={getStatusColor(practitioner.status)}>
                  {practitioner.status === 'on-leave' ? 'On Leave' : practitioner.status}
                </Badge>

                {/* Stats */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{practitioner.patients} Patients</span>
                </div>

                {/* Contact Info */}
                <div className="w-full space-y-2 pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground truncate">{practitioner.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground">{practitioner.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <span className="text-muted-foreground">Joined {new Date(practitioner.joinDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PractitionersPage;