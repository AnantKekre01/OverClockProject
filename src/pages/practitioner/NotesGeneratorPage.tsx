import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Badge } from '../../components/ui/badge';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { useToast } from '../../hooks/use-toast';
import { 
  FileText, 
  Plus, 
  Sparkles, 
  Clock, 
  User,
  Calendar,
  Download,
  Save,
  Trash2,
  Copy,
  CheckCircle
} from 'lucide-react';

interface BulletPoint {
  id: string;
  text: string;
  category: 'symptoms' | 'observations' | 'treatments' | 'followup' | 'general';
}

interface PatientNote {
  id: string;
  patientName: string;
  patientId: string;
  date: string;
  bulletPoints: BulletPoint[];
  aiSummary: string;
  diagnosis: string;
  treatmentPlan: string;
  createdAt: string;
}

const NotesGeneratorPage: React.FC = () => {
  const { toast } = useToast();
  const [currentBulletPoints, setCurrentBulletPoints] = useState<BulletPoint[]>([]);
  const [newBulletPoint, setNewBulletPoint] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BulletPoint['category']>('symptoms');
  const [selectedPatient, setSelectedPatient] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSummary, setGeneratedSummary] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [treatmentPlan, setTreatmentPlan] = useState('');

  // Mock saved notes
  const [savedNotes, setSavedNotes] = useState<PatientNote[]>([
    {
      id: '1',
      patientName: 'John Doe',
      patientId: 'P001',
      date: '2024-03-15',
      bulletPoints: [
        { id: '1', text: 'Complains of chronic lower back pain for 3 months', category: 'symptoms' },
        { id: '2', text: 'Vata aggravation observed - dry skin, constipation', category: 'observations' },
        { id: '3', text: 'Recommended Kati Basti therapy', category: 'treatments' }
      ],
      aiSummary: 'Patient presents with chronic lower back pain lasting 3 months, showing clear signs of Vata dosha aggravation including dry skin and constipation. Kati Basti therapy has been recommended as the primary treatment approach.',
      diagnosis: 'Vata-type lumbar pain (Kati Shula)',
      treatmentPlan: 'Kati Basti for 7 days, followed by internal medications',
      createdAt: '2024-03-15T10:30:00'
    }
  ]);

  const categoryColors = {
    symptoms: 'bg-red-500/10 text-red-600 border-red-500/20',
    observations: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    treatments: 'bg-green-500/10 text-green-600 border-green-500/20',
    followup: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    general: 'bg-gray-500/10 text-gray-600 border-gray-500/20'
  };

  const categoryIcons = {
    symptoms: '🩺',
    observations: '👁️',
    treatments: '💊',
    followup: '📅',
    general: '📝'
  };

  const mockPatients = [
    { id: 'P001', name: 'John Doe' },
    { id: 'P002', name: 'Jane Smith' },
    { id: 'P003', name: 'Robert Johnson' },
    { id: 'P004', name: 'Maria Garcia' }
  ];

  const handleAddBulletPoint = () => {
    if (newBulletPoint.trim()) {
      const newPoint: BulletPoint = {
        id: Date.now().toString(),
        text: newBulletPoint,
        category: selectedCategory
      };
      setCurrentBulletPoints([...currentBulletPoints, newPoint]);
      setNewBulletPoint('');
    }
  };

  const handleDeleteBulletPoint = (id: string) => {
    setCurrentBulletPoints(currentBulletPoints.filter(point => point.id !== id));
  };

  const generateAISummary = () => {
    if (currentBulletPoints.length === 0) {
      toast({
        title: "No bullet points",
        description: "Please add some bullet points before generating a summary",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI processing
    setTimeout(() => {
      // Group bullet points by category
      const symptoms = currentBulletPoints.filter(p => p.category === 'symptoms');
      const observations = currentBulletPoints.filter(p => p.category === 'observations');
      const treatments = currentBulletPoints.filter(p => p.category === 'treatments');
      const followup = currentBulletPoints.filter(p => p.category === 'followup');
      const general = currentBulletPoints.filter(p => p.category === 'general');

      // Generate comprehensive summary
      let summary = "CLINICAL CONSULTATION SUMMARY\n\n";
      
      if (symptoms.length > 0) {
        summary += "Chief Complaints:\n";
        summary += "The patient presents with " + symptoms.map(s => s.text.toLowerCase()).join(', ') + ". ";
      }
      
      if (observations.length > 0) {
        summary += "\n\nClinical Observations:\n";
        summary += "Upon examination, " + observations.map(o => o.text).join('. ') + ". ";
      }
      
      if (treatments.length > 0) {
        summary += "\n\nTreatment Approach:\n";
        summary += treatments.map(t => t.text).join('. ') + ". ";
      }
      
      if (followup.length > 0) {
        summary += "\n\nFollow-up Plan:\n";
        summary += followup.map(f => f.text).join('. ') + ". ";
      }
      
      if (general.length > 0) {
        summary += "\n\nAdditional Notes:\n";
        summary += general.map(g => g.text).join('. ') + ". ";
      }

      summary += "\n\nRecommendations:\nThe patient should maintain regular follow-ups and adhere to the prescribed treatment protocol for optimal results.";

      setGeneratedSummary(summary);
      
      // Generate diagnosis based on symptoms
      if (symptoms.length > 0) {
        const firstSymptom = symptoms[0].text.toLowerCase();
        if (firstSymptom.includes('pain')) {
          setDiagnosis('Vata-related disorder with pain manifestation');
        } else if (firstSymptom.includes('digest')) {
          setDiagnosis('Pitta imbalance affecting digestive system');
        } else if (firstSymptom.includes('fatigue') || firstSymptom.includes('tired')) {
          setDiagnosis('Kapha accumulation with energy depletion');
        } else {
          setDiagnosis('Multi-dosha imbalance requiring comprehensive treatment');
        }
      }
      
      // Generate treatment plan
      setTreatmentPlan('Panchakarma therapy protocol with appropriate preparatory and post-treatment procedures, dietary modifications, and lifestyle counseling.');
      
      setIsGenerating(false);
      
      toast({
        title: "Summary Generated",
        description: "AI has successfully generated a comprehensive summary of your notes",
      });
    }, 2000);
  };

  const handleSaveNote = () => {
    if (!selectedPatient || currentBulletPoints.length === 0 || !generatedSummary) {
      toast({
        title: "Incomplete Note",
        description: "Please select a patient and generate a summary before saving",
        variant: "destructive"
      });
      return;
    }

    const patient = mockPatients.find(p => p.id === selectedPatient);
    const newNote: PatientNote = {
      id: Date.now().toString(),
      patientName: patient?.name || '',
      patientId: selectedPatient,
      date: new Date().toISOString().split('T')[0],
      bulletPoints: currentBulletPoints,
      aiSummary: generatedSummary,
      diagnosis: diagnosis,
      treatmentPlan: treatmentPlan,
      createdAt: new Date().toISOString()
    };

    setSavedNotes([newNote, ...savedNotes]);
    
    // Reset form
    setCurrentBulletPoints([]);
    setGeneratedSummary('');
    setDiagnosis('');
    setTreatmentPlan('');
    setSelectedPatient('');
    
    toast({
      title: "Note Saved",
      description: "Patient consultation note has been saved successfully",
    });
  };

  const handleCopyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied",
      description: "Summary copied to clipboard",
    });
  };

  const handleExportNote = (note: PatientNote) => {
    const content = `
PATIENT CONSULTATION NOTE
========================
Patient: ${note.patientName} (${note.patientId})
Date: ${note.date}

BULLET POINTS:
${note.bulletPoints.map(p => `• [${p.category.toUpperCase()}] ${p.text}`).join('\n')}

AI-GENERATED SUMMARY:
${note.aiSummary}

DIAGNOSIS:
${note.diagnosis}

TREATMENT PLAN:
${note.treatmentPlan}
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `consultation-note-${note.patientId}-${note.date}.txt`;
    a.click();
    
    toast({
      title: "Exported",
      description: "Note exported successfully",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">AI Notes Generator</h1>
        <p className="text-muted-foreground mt-2">
          Add bullet points from consultation and let AI generate comprehensive notes
        </p>
      </div>

      <Tabs defaultValue="create" className="space-y-4">
        <TabsList>
          <TabsTrigger value="create">Create Note</TabsTrigger>
          <TabsTrigger value="saved">Saved Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="create" className="space-y-6">
          {/* Patient Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Patient Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient">Select Patient</Label>
                  <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockPatients.map(patient => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} ({patient.id})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Consultation Date</Label>
                  <div className="flex items-center space-x-2 mt-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bullet Points Input */}
          <Card>
            <CardHeader>
              <CardTitle>Consultation Notes</CardTitle>
              <CardDescription>
                Add bullet points about what the patient told you during consultation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Select value={selectedCategory} onValueChange={(value: any) => setSelectedCategory(value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="symptoms">
                      <span className="flex items-center gap-2">
                        {categoryIcons.symptoms} Symptoms
                      </span>
                    </SelectItem>
                    <SelectItem value="observations">
                      <span className="flex items-center gap-2">
                        {categoryIcons.observations} Observations
                      </span>
                    </SelectItem>
                    <SelectItem value="treatments">
                      <span className="flex items-center gap-2">
                        {categoryIcons.treatments} Treatments
                      </span>
                    </SelectItem>
                    <SelectItem value="followup">
                      <span className="flex items-center gap-2">
                        {categoryIcons.followup} Follow-up
                      </span>
                    </SelectItem>
                    <SelectItem value="general">
                      <span className="flex items-center gap-2">
                        {categoryIcons.general} General
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  placeholder="Enter a bullet point..."
                  value={newBulletPoint}
                  onChange={(e) => setNewBulletPoint(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddBulletPoint()}
                  className="flex-1"
                />
                <Button onClick={handleAddBulletPoint} className="btn-gradient-primary">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>

              {/* Display Bullet Points */}
              <div className="space-y-2">
                {currentBulletPoints.length === 0 ? (
                  <Alert>
                    <AlertDescription>
                      No bullet points added yet. Start adding points about the consultation.
                    </AlertDescription>
                  </Alert>
                ) : (
                  currentBulletPoints.map((point) => (
                    <div key={point.id} className="flex items-start gap-2 p-3 bg-muted/50 rounded-lg">
                      <Badge className={categoryColors[point.category]}>
                        {categoryIcons[point.category]} {point.category}
                      </Badge>
                      <span className="flex-1 text-sm">{point.text}</span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteBulletPoint(point.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  ))
                )}
              </div>

              {currentBulletPoints.length > 0 && (
                <Button 
                  onClick={generateAISummary} 
                  className="w-full btn-gradient-primary"
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Clock className="h-4 w-4 mr-2 animate-spin" />
                      Generating Summary...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate AI Summary
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Generated Summary */}
          {generatedSummary && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  AI-Generated Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Clinical Summary</Label>
                  <Textarea
                    value={generatedSummary}
                    onChange={(e) => setGeneratedSummary(e.target.value)}
                    className="min-h-[200px] mt-2"
                  />
                </div>
                
                <div>
                  <Label>Diagnosis</Label>
                  <Input
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    className="mt-2"
                  />
                </div>
                
                <div>
                  <Label>Treatment Plan</Label>
                  <Textarea
                    value={treatmentPlan}
                    onChange={(e) => setTreatmentPlan(e.target.value)}
                    className="min-h-[100px] mt-2"
                  />
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSaveNote} className="btn-gradient-primary">
                    <Save className="h-4 w-4 mr-2" />
                    Save Note
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleCopyToClipboard(generatedSummary)}
                  >
                    <Copy className="h-4 w-4 mr-2" />
                    Copy Summary
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="saved" className="space-y-4">
          {savedNotes.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No saved notes yet</p>
              </CardContent>
            </Card>
          ) : (
            savedNotes.map((note) => (
              <Card key={note.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>{note.patientName}</CardTitle>
                      <CardDescription>
                        {note.patientId} • {new Date(note.date).toLocaleDateString()}
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleExportNote(note)}
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Bullet Points:</p>
                    <div className="space-y-1">
                      {note.bulletPoints.map((point) => (
                        <div key={point.id} className="flex items-center gap-2">
                          <Badge variant="outline" className={`text-xs ${categoryColors[point.category]}`}>
                            {point.category}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{point.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">AI Summary:</p>
                    <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                      {note.aiSummary}
                    </p>
                  </div>
                  
                  {note.diagnosis && (
                    <div>
                      <p className="text-sm font-medium mb-1">Diagnosis:</p>
                      <p className="text-sm text-muted-foreground">{note.diagnosis}</p>
                    </div>
                  )}
                  
                  {note.treatmentPlan && (
                    <div>
                      <p className="text-sm font-medium mb-1">Treatment Plan:</p>
                      <p className="text-sm text-muted-foreground">{note.treatmentPlan}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default NotesGeneratorPage;