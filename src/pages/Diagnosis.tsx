import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Volume2, Hand, Brain, ArrowRight } from "lucide-react";

export default function Diagnosis() {
  const diagnosisData = [
    {
      icon: Eye,
      title: "Visual Learning Preferred",
      description: "Best learns through images, diagrams, and visual aids",
      color: "bg-primary-soft text-primary-foreground"
    },
    {
      icon: Volume2,
      title: "Mild Sensory Sensitivity",
      description: "Benefits from reduced audio stimulation and calm environments",
      color: "bg-accent-soft text-accent-foreground"
    },
    {
      icon: Hand,
      title: "Structured Learning Approach",
      description: "Thrives with clear routines and step-by-step instructions",
      color: "bg-success-soft text-success-foreground"
    },
    {
      icon: Brain,
      title: "Detail-Oriented Processing",
      description: "Excels when given time to process information thoroughly",
      color: "bg-gentle-purple/20 text-gentle-purple"
    }
  ];

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Your Learning Profile
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Based on your professional diagnosis, we've prepared a personalized learning approach 
            that matches your unique strengths and preferences.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-6 w-6 text-primary" />
              Professional Assessment Summary
            </CardTitle>
            <CardDescription>
              Provided by your healthcare professional
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {diagnosisData.map((item, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg border bg-card">
                  <div className={`p-3 rounded-full ${item.color}`}>
                    <item.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-card-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-2">Ready to Customize Your Experience?</h3>
                <p className="text-muted-foreground">
                  Choose a theme that feels comfortable and calming for your learning sessions.
                </p>
              </div>
              <Badge variant="secondary" className="px-4 py-2">
                Profile Complete
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="text-center">
          <Link to="/theme-selection">
            <Button size="lg" className="text-lg px-8 py-4">
              Proceed to Theme Selection
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            This information is kept private and secure. Only you can see your learning profile.
          </p>
        </div>
      </div>
    </div>
  );
}