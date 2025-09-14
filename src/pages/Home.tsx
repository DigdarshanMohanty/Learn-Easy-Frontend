import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Users, Shield, Heart } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6">
            Learn Easy – Accessible Education for All
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Personalized study plans designed for autistic learners. 
            Simple, clear, and adapted to your unique learning style.
          </p>
          
          <div className="mb-12">
            <img 
              src={heroImage} 
              alt="Peaceful learning environment with diverse students studying"
              className="w-full max-w-3xl mx-auto rounded-lg shadow-lg"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/login">
              <Button size="lg" className="text-lg px-8 py-4">
                Get Started Today
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
            Why Choose Learn Easy?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-primary-soft rounded-full flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Personalized Learning</h3>
                <p className="text-muted-foreground">
                  Study plans based on your professional diagnosis and learning preferences.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-accent-soft rounded-full flex items-center justify-center">
                  <Users className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Accessible Design</h3>
                <p className="text-muted-foreground">
                  Clear navigation, calm colors, and dyslexia-friendly fonts for comfortable learning.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-success-soft rounded-full flex items-center justify-center">
                  <Shield className="h-8 w-8 text-success-foreground" />
                </div>
                <h3 className="text-xl font-semibold">Safe & Secure</h3>
                <p className="text-muted-foreground">
                  Your data is protected with GDPR compliance and privacy-first design.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-gentle-purple/20 rounded-full flex items-center justify-center">
                  <Heart className="h-8 w-8 text-gentle-purple" />
                </div>
                <h3 className="text-xl font-semibold">Supportive Community</h3>
                <p className="text-muted-foreground">
                  Access to caregivers, teachers, and support resources when you need them.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of learners who have found success with our accessible education platform.
          </p>
          <Link to="/login">
            <Button size="lg" className="text-lg px-8 py-4">
              Start Your Journey
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}