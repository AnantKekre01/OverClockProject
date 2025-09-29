import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Calendar, Settings, LayoutDashboard, Leaf, Droplets, Heart, Wind, Zap, Search, ShoppingCart, User, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import herbsImage from '@/assets/ayurvedic-herbs.jpg';
import meditationImage from '@/assets/meditation-space.jpg';
import oilTherapyImage from '@/assets/oil-therapy.jpg';
import heroBackground from '@/assets/ayurveda-hero.jpg';
import VoiceChatBot from '@/components/VoiceChatBot';

const Index = () => {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      {/* Clean Navigation */}
      <nav className="bg-background border-b border-border/30 sticky top-0 z-50 backdrop-blur-sm bg-background/95">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Leaf className="h-7 w-7 text-primary" />
              <span className="text-xl font-medium text-foreground">AyurVeda</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
                Home
              </Link>
              <Link to="/schedule" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Shop
              </Link>
              <Link to="/schedule" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                Community
              </Link>
              <Link to="/settings" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                About Us
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              <Search className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <ShoppingCart className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              
              {/* Theme Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="h-9 w-9 p-0"
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
              
              {/* Login Button */}
              <Link to="/login">
                <Button variant="outline" size="sm" className="font-medium">
                  <User className="mr-2 h-4 w-4" />
                  Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 px-6 lg:px-8 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroBackground})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          <div className="absolute inset-0 bg-background/80 dark:bg-background/90"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight">
                  Overall Wellness <br />
                  through <span className="text-primary">Ayurveda</span> <br />
                  is our muse
                </h1>
                
                <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Complete switch to chemical-free products to nourish your soul.
                </p>
                
                <Button 
                  size="lg" 
                  className="px-8 py-6 text-lg font-medium bg-primary hover:bg-primary-hover text-primary-foreground rounded-full shadow-soft hover:shadow-medium transition-all duration-300"
                >
                  Explore More
                </Button>
              </div>
            </div>

            
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
              The Five Sacred <span className="text-primary">Panchakarma</span> Therapies
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Experience complete purification and healing through our authentic five-step Ayurvedic treatment program.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
            
          <Link to="/dashboard/patient/therapy/vamana">
            <Card className="p-8 text-center group hover-lift bg-card border border-border/50 rounded-2xl cursor-pointer">
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Wind className="h-8 w-8 text-primary" />
                </div>
                <img 
                  src={herbsImage} 
                  alt="Vamana - Therapeutic Emesis" 
                  className="w-full h-40 object-cover rounded-xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-foreground">Vamana</h3>
              <p className="text-sm text-primary/80 font-medium mb-3 uppercase tracking-wide">
                Therapeutic Emesis
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Cleanses the upper respiratory tract and stomach, treating Kapha-related disorders like asthma and allergies.
              </p>
            </Card>
          </Link>


          <Link to="/dashboard/patient/therapy/virechana">
            <Card className="p-8 text-center group hover-lift bg-card border border-border/50 rounded-2xl cursor-pointer">
              <div className="mb-6">
                <div className="w-16 h-16 bg-healing-green/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-healing-green/20 transition-colors">
                  <Droplets className="h-8 w-8 text-healing-green" />
                </div>
                <img 
                  src={oilTherapyImage} 
                  alt="Virechana - Therapeutic Purgation" 
                  className="w-full h-40 object-cover rounded-xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-foreground">Virechana</h3>
              <p className="text-sm text-healing-green/80 font-medium mb-3 uppercase tracking-wide">
                Therapeutic Purgation
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Purifies the small intestine and liver, ideal for treating Pitta disorders and inflammatory diseases.
              </p>
            </Card>
          </Link>


          <Link to="/dashboard/patient/therapy/basti">
            <Card className="p-8 text-center group hover-lift bg-card border border-border/50 rounded-2xl cursor-pointer">
              <div className="mb-6">
                <div className="w-16 h-16 bg-wellness-purple/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-wellness-purple/20 transition-colors">
                  <Heart className="h-8 w-8 text-wellness-purple" />
                </div>
                <img 
                  src={meditationImage} 
                  alt="Basti - Medicated Enema Therapy" 
                  className="w-full h-40 object-cover rounded-xl"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-foreground">Basti</h3>
              <p className="text-sm text-wellness-purple/80 font-medium mb-3 uppercase tracking-wide">
                Medicated Enema Therapy
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Most important therapy that cleanses the colon and balances Vata dosha, treating nervous system disorders.
              </p>
            </Card>
          </Link>
          </div>

          {/* Second Row - Nasya and Raktamokshana responsive */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-8">
            {/* Nasya */}
            <Link to="/dashboard/patient/therapy/nasya">
              <Card className="p-8 text-center group hover-lift bg-card border border-border/50 rounded-2xl cursor-pointer">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-care-orange/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-care-orange/20 transition-colors">
                    <Zap className="h-8 w-8 text-care-orange" />
                  </div>
                  <img 
                    src={herbsImage} 
                    alt="Nasya - Nasal Therapy" 
                    className="w-full h-40 object-cover rounded-xl"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">Nasya</h3>
                <p className="text-sm text-care-orange/80 font-medium mb-3 uppercase tracking-wide">
                  Nasal Therapy
                </p>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Medicated oils through nasal passage to treat sinus conditions and enhance mental clarity.
                </p>
              </Card>
            </Link>

            {/* Raktamokshana */}
            <Link to="/dashboard/patient/therapy/raktamokshana">
              <Card className="p-8 text-center group hover-lift bg-card border border-border/50 rounded-2xl cursor-pointer">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-error/20 transition-colors">
                    <Droplets className="h-8 w-8 text-error" />
                  </div>
                  <img 
                    src={oilTherapyImage} 
                    alt="Raktamokshana - Blood Cleansing Therapy" 
                    className="w-full h-40 object-cover rounded-xl"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-foreground">Raktamokshana</h3>
                <p className="text-sm text-error/80 font-medium mb-3 uppercase tracking-wide">
                  Blood Cleansing Therapy
                </p>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  Specialized blood purification to treat chronic skin conditions and inflammatory diseases.
                </p>
              </Card>
            </Link>
          </div>

          {/* Recommendation Engine Button */}
          <div className="text-center mt-12">
            <Link to="/dashboard/patient/recommendation">
              <Button 
                size="lg" 
                className="px-8 py-6 text-lg font-medium bg-gradient-primary text-primary-foreground rounded-full shadow-medium hover:shadow-strong transition-all duration-300"
              >
                <Zap className="mr-2 h-5 w-5" />
                Find Your Perfect Therapy
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12 animate-scale-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
              Begin Your <span className="text-primary">Healing Journey</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
              Our experienced practitioners will guide you through a personalized assessment to determine the best Panchakarma therapy for your unique needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/schedule">
                <Button size="lg" className="px-8 py-6 text-lg font-medium bg-primary hover:bg-primary-hover text-primary-foreground rounded-full shadow-medium hover:shadow-strong transition-all duration-300">
                  <Calendar className="mr-2 h-5 w-5" />
                  Schedule Consultation
                </Button>
              </Link>
              <Link to="/admin">
                <Button variant="outline" size="lg" className="px-8 py-6 text-lg font-medium border-2 border-border hover:border-primary hover:text-primary rounded-full transition-all duration-300">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Leaf className="h-6 w-6 text-primary" />
            <span className="text-lg font-medium text-foreground">AyurVeda</span>
          </div>
          <p className="text-muted-foreground">
            Ancient wisdom. Modern healing. Natural wellness.
          </p>
        </div>
      </footer>

      {/* Voice Chat Bot */}
      <VoiceChatBot />
    </div>
  );
};

export default Index;