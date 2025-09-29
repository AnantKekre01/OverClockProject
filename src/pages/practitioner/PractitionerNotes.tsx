import React, { useState } from 'react';
import { FileText, Search, Plus, Calendar, User, Edit, Eye } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Textarea } from '../../components/ui/textarea';

const PractitionerNotes: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNote, setSelectedNote] = useState<string | null>(null);

  // Mock session notes data
  const sessionNotes = [
    {
      id: '1',
      patientName: 'Sarah Mitchell',
      sessionDate: '2024-01-20',
      sessionType: 'CBT Session',
      duration: 50,
      goals: ['Reduce anxiety symptoms', 'Practice mindfulness techniques'],
      notes: `Session focused on cognitive restructuring techniques. Patient showed good understanding of thought challenging exercises. Practiced grounding techniques for panic attacks. Homework assigned: daily thought diary and 10-minute mindfulness practice.

Key observations:
- Patient more receptive to CBT techniques this session
- Reported 30% reduction in panic attacks since last session
- Improved sleep quality noted

Next session plan: Continue with exposure therapy preparation`,
      mood: 'Improved',
      progress: 'Good',
      nextSession: '2024-01-27'
    },
    {
      id: '2',
      patientName: 'Michael Rodriguez',
      sessionDate: '2024-01-19',
      sessionType: 'Family Therapy',
      duration: 60,
      goals: ['Improve communication', 'Resolve conflicts'],
      notes: `Joint session with spouse focused on communication patterns. Introduced the speaker-listener technique. Both parties engaged well with the exercise. Discussed the importance of active listening and validation.

Key observations:
- Both partners willing to practice new techniques
- Some resistance to feedback, but overall positive engagement
- Homework: Practice speaker-listener technique daily for 15 minutes

Areas to address next session:
- Conflict resolution strategies
- Setting healthy boundaries`,
      mood: 'Stable',
      progress: 'Moderate',
      nextSession: '2024-01-26'
    },
    {
      id: '3',
      patientName: 'Lisa Johnson',
      sessionDate: '2024-01-18',
      sessionType: 'Psychodynamic',
      duration: 50,
      goals: ['Process childhood trauma', 'Improve self-awareness'],
      notes: `Deep exploration of early childhood relationships and their impact on current patterns. Patient made significant breakthrough in understanding connection between past experiences and current relationship difficulties.

Key insights:
- Recognition of avoidance patterns in relationships
- Increased emotional awareness and expression
- Willingness to explore difficult memories

Therapeutic techniques used:
- Free association
- Transference analysis
- Dream interpretation

Next session focus: Continue processing childhood experiences`,
      mood: 'Reflective',
      progress: 'Significant',
      nextSession: '2024-01-25'
    },
    {
      id: '4',
      patientName: 'David Kim',
      sessionDate: '2024-01-17',
      sessionType: 'Individual Therapy',
      duration: 50,
      goals: ['Career transition support', 'Manage work stress'],
      notes: `Discussed career transition anxieties and explored values-based decision making. Patient completed values clarification exercise and identified top 5 core values. Addressed imposter syndrome and self-doubt.

Action items:
- Complete informational interviews with 3 professionals in target field
- Practice self-compassion techniques
- Update resume and LinkedIn profile

Coping strategies discussed:
- Stress management techniques
- Boundary setting at current job
- Self-care practices

Patient shows good motivation for change`,
      mood: 'Motivated',
      progress: 'Good',
      nextSession: '2024-01-24'
    }
  ];

  const filteredNotes = sessionNotes.filter(note =>
    note.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.sessionType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.notes.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getProgressColor = (progress: string) => {
    switch (progress) {
      case 'Significant': return 'bg-success text-success-foreground';
      case 'Good': return 'bg-medical-blue text-white';
      case 'Moderate': return 'bg-warning text-warning-foreground';
      case 'Limited': return 'bg-care-orange text-white';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getMoodColor = (mood: string) => {
    switch (mood) {
      case 'Improved': return 'bg-healing-green/10 text-healing-green border-healing-green/20';
      case 'Stable': return 'bg-medical-blue/10 text-medical-blue border-medical-blue/20';
      case 'Reflective': return 'bg-wellness-purple/10 text-wellness-purple border-wellness-purple/20';
      case 'Motivated': return 'bg-care-orange/10 text-care-orange border-care-orange/20';
      default: return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-poppins font-bold">Session Notes</h1>
          <p className="text-muted-foreground mt-2">
            View and manage therapy session documentation
          </p>
        </div>
        <Button className="btn-gradient-primary">
          <Plus className="mr-2 h-4 w-4" />
          New Note
        </Button>
      </div>

      {/* Search */}
      <div className="flex items-center space-x-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search notes, patients, or content..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-medical-blue/10 rounded-lg">
                <FileText className="h-5 w-5 text-medical-blue" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Notes</p>
                <p className="text-2xl font-bold">{sessionNotes.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-healing-green/10 rounded-lg">
                <User className="h-5 w-5 text-healing-green" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Patients</p>
                <p className="text-2xl font-bold">{new Set(sessionNotes.map(n => n.patientName)).size}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-wellness-purple/10 rounded-lg">
                <Calendar className="h-5 w-5 text-wellness-purple" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">This Week</p>
                <p className="text-2xl font-bold">4</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="card-medical">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-care-orange/10 rounded-lg">
                <Edit className="h-5 w-5 text-care-orange" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Drafts</p>
                <p className="text-2xl font-bold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Session Notes List */}
      <Card className="card-medical">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Recent Session Notes</span>
          </CardTitle>
          <CardDescription>
            Click on any note to view full details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredNotes.map((note) => (
              <div
                key={note.id}
                className="border border-border rounded-lg p-4 hover:bg-card-hover transition-colors cursor-pointer"
                onClick={() => setSelectedNote(selectedNote === note.id ? null : note.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">{note.patientName}</h3>
                      <Badge variant="outline">{note.sessionType}</Badge>
                      <Badge className={getMoodColor(note.mood)}>
                        {note.mood}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{note.sessionDate}</span>
                      </div>
                      <span>•</span>
                      <span>{note.duration} minutes</span>
                      <span>•</span>
                      <span>Next: {note.nextSession}</span>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {note.goals.map((goal, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {goal}
                        </Badge>
                      ))}
                    </div>

                    {selectedNote !== note.id && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {note.notes.substring(0, 150)}...
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <Badge className={getProgressColor(note.progress)}>
                      {note.progress}
                    </Badge>
                    <Button variant="ghost" size="sm">
                      {selectedNote === note.id ? <Eye className="h-4 w-4" /> : <Edit className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                {selectedNote === note.id && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Session Notes:</h4>
                      <div className="whitespace-pre-wrap text-sm">
                        {note.notes}
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Edit className="mr-2 h-4 w-4" />
                        Edit Note
                      </Button>
                      <Button variant="outline" size="sm">
                        Export PDF
                      </Button>
                    </div>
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

export default PractitionerNotes;