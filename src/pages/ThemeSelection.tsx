import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "@/components/ui/theme-provider";
import { Sun, Moon, Eye, Check, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ThemeSelection() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const { setTheme } = useTheme();
  const navigate = useNavigate();
  const { toast } = useToast();

  const themes = [
    {
      id: "light",
      name: "Soft Pastel Theme",
      description: "Gentle colors and plenty of white space for comfortable reading",
      icon: Sun,
      preview: "bg-gradient-to-br from-blue-50 to-green-50",
      recommended: true
    },
    {
      id: "dark",
      name: "Dark Theme",
      description: "Reduced eye strain with dark backgrounds and soft highlights",
      icon: Moon,
      preview: "bg-gradient-to-br from-gray-800 to-gray-900"
    },
    {
      id: "high-contrast",
      name: "High Contrast Theme",
      description: "Maximum clarity with bold text and clear visual boundaries",
      icon: Eye,
      preview: "bg-gradient-to-br from-white to-gray-100 border-2 border-black"
    }
  ];

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
    setTheme(themeId as any);
  };

  const handleProceed = () => {
    if (selectedTheme) {
      toast({
        title: "Theme Applied Successfully!",
        description: "Your learning environment is now customized for you.",
      });
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Choose Your Learning Theme
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select a visual theme that feels comfortable and helps you focus. 
            You can change this anytime in your settings.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {themes.map((theme) => (
            <Card 
              key={theme.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                selectedTheme === theme.id 
                  ? 'ring-2 ring-primary shadow-lg transform scale-105' 
                  : 'hover:scale-102'
              }`}
              onClick={() => handleThemeSelect(theme.id)}
            >
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Theme Preview */}
                  <div className={`h-32 rounded-lg ${theme.preview} flex items-center justify-center relative overflow-hidden`}>
                    <theme.icon className={`h-8 w-8 ${
                      theme.id === 'dark' ? 'text-white' : 'text-gray-600'
                    }`} />
                    {theme.recommended && (
                      <Badge className="absolute top-2 right-2 bg-success text-success-foreground">
                        Recommended
                      </Badge>
                    )}
                    {selectedTheme === theme.id && (
                      <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
                        <div className="bg-primary rounded-full p-2">
                          <Check className="h-6 w-6 text-primary-foreground" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Theme Info */}
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold">{theme.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {theme.description}
                    </p>
                  </div>

                  {/* Selection Indicator */}
                  <div className="flex justify-center">
                    <Button 
                      variant={selectedTheme === theme.id ? "default" : "outline"}
                      size="sm"
                      className="w-full"
                    >
                      {selectedTheme === theme.id ? "Selected" : "Select Theme"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {selectedTheme && (
          <div className="text-center space-y-6">
            <Card className="max-w-md mx-auto">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-2 text-success">
                    <Check className="h-5 w-5" />
                    <span className="font-medium">Theme Applied Successfully</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Your learning environment has been customized. You can change this anytime in settings.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Button 
              size="lg" 
              className="text-lg px-8 py-4"
              onClick={handleProceed}
            >
              Apply Theme and Proceed
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}

        {!selectedTheme && (
          <div className="text-center">
            <p className="text-muted-foreground">
              Please select a theme to continue
            </p>
          </div>
        )}
      </div>
    </div>
  );
}