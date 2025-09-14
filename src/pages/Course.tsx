import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Download, 
  FileText, 
  CheckCircle,
  Clock,
  Volume2,
  VolumeX
} from "lucide-react";

export default function Course() {
  const { id } = useParams();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(1);

  const course = {
    title: "Visual Learning Basics",
    description: "Introduction to learning with images, diagrams, and visual aids",
    progress: 75,
    totalChapters: 8,
    completedChapters: 6
  };

  const chapters = [
    { id: 1, title: "Welcome to Visual Learning", duration: "5 min", completed: true },
    { id: 2, title: "Understanding Visual Processing", duration: "8 min", completed: true },
    { id: 3, title: "Types of Visual Aids", duration: "12 min", completed: true },
    { id: 4, title: "Creating Visual Notes", duration: "15 min", completed: true },
    { id: 5, title: "Mind Mapping Techniques", duration: "10 min", completed: true },
    { id: 6, title: "Digital Visual Tools", duration: "18 min", completed: true },
    { id: 7, title: "Practice Exercises", duration: "20 min", completed: false, current: true },
    { id: 8, title: "Summary and Next Steps", duration: "8 min", completed: false }
  ];

  const currentChapter = chapters.find(ch => ch.id === activeChapter);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border px-4 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-semibold">{course.title}</h1>
              <p className="text-sm text-muted-foreground">
                Chapter {activeChapter} of {course.totalChapters}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium">{course.progress}% Complete</p>
              <Progress value={course.progress} className="w-32 h-2" />
            </div>
            <Badge variant="secondary">
              {course.completedChapters}/{course.totalChapters} chapters
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Video/Content Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Video Player */}
            <Card>
              <CardContent className="p-0">
                <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                    <div className="text-center text-white space-y-4">
                      <div className="text-6xl">📚</div>
                      <h3 className="text-2xl font-semibold">Practice Exercises</h3>
                      <p className="text-lg opacity-90">Interactive visual learning activities</p>
                    </div>
                  </div>
                  
                  {/* Video Controls */}
                  <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-4">
                    <div className="flex items-center gap-4">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-white hover:bg-white/20"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
                      </Button>
                      
                      <div className="flex-1">
                        <Progress value={35} className="h-1" />
                      </div>
                      
                      <div className="text-white text-sm">
                        7:32 / 20:15
                      </div>
                      
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-white hover:bg-white/20"
                        onClick={() => setIsMuted(!isMuted)}
                      >
                        {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chapter Content */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                    {activeChapter}
                  </div>
                  {currentChapter?.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  In this chapter, you'll practice creating visual learning aids using simple techniques. 
                  These exercises are designed to help you understand how visual elements can improve 
                  comprehension and retention.
                </p>
                
                <div className="flex gap-3">
                  <Button>
                    <Download className="h-4 w-4 mr-2" />
                    Download Worksheet
                  </Button>
                  <Button variant="outline">
                    <FileText className="h-4 w-4 mr-2" />
                    Take Quiz
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-between">
              <Button 
                variant="outline"
                disabled={activeChapter === 1}
                onClick={() => setActiveChapter(Math.max(1, activeChapter - 1))}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous Chapter
              </Button>
              <Button 
                disabled={activeChapter === course.totalChapters}
                onClick={() => setActiveChapter(Math.min(course.totalChapters, activeChapter + 1))}
              >
                Next Chapter
                <ArrowLeft className="h-4 w-4 ml-2 rotate-180" />
              </Button>
            </div>
          </div>

          {/* Sidebar - Chapter List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Course Contents</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="space-y-1">
                  {chapters.map((chapter) => (
                    <button
                      key={chapter.id}
                      onClick={() => setActiveChapter(chapter.id)}
                      className={`w-full text-left p-4 border-b border-border hover:bg-muted/50 transition-colors ${
                        activeChapter === chapter.id ? 'bg-primary/10 border-l-4 border-l-primary' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {chapter.completed ? (
                            <CheckCircle className="h-5 w-5 text-success" />
                          ) : chapter.current ? (
                            <div className="w-5 h-5 bg-primary rounded-full" />
                          ) : (
                            <div className="w-5 h-5 border-2 border-muted rounded-full" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm leading-snug mb-1">
                            {chapter.title}
                          </p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {chapter.duration}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}