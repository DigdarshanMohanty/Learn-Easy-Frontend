import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Clock, 
  Award, 
  Play, 
  Download, 
  Users,
  CheckCircle,
  TrendingUp
} from "lucide-react";

export default function Dashboard() {
  const courses = [
    {
      id: 1,
      title: "Visual Learning Basics",
      description: "Introduction to learning with images, diagrams, and visual aids",
      progress: 75,
      duration: "2 hours",
      lessons: 8,
      completed: 6,
      difficulty: "Beginner",
      color: "bg-primary-soft"
    },
    {
      id: 2,
      title: "Daily Life Skills",
      description: "Practical skills for independence and daily routines",
      progress: 45,
      duration: "3 hours",
      lessons: 12,
      completed: 5,
      difficulty: "Intermediate",
      color: "bg-accent-soft"
    },
    {
      id: 3,
      title: "Communication Strategies",
      description: "Building effective communication in different settings",
      progress: 20,
      duration: "2.5 hours",
      lessons: 10,
      completed: 2,
      difficulty: "Beginner",
      color: "bg-success-soft"
    }
  ];

  const achievements = [
    { name: "First Lesson Complete", icon: CheckCircle, unlocked: true },
    { name: "Week Streak", icon: TrendingUp, unlocked: true },
    { name: "Course Master", icon: Award, unlocked: false }
  ];

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
            Welcome back, Alex!
          </h1>
          <p className="text-lg text-muted-foreground">
            Continue your personalized learning journey
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-primary-soft p-3 rounded-full">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Overall Progress</p>
                  <p className="text-2xl font-bold text-primary">67%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-success-soft p-3 rounded-full">
                  <CheckCircle className="h-6 w-6 text-success-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Lessons Completed</p>
                  <p className="text-2xl font-bold text-primary">13</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-accent-soft p-3 rounded-full">
                  <Clock className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Hours Studied</p>
                  <p className="text-2xl font-bold text-primary">24</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content - Courses */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-primary">Your Courses</h2>
              <Button variant="outline" size="sm">
                <BookOpen className="h-4 w-4 mr-2" />
                Browse All
              </Button>
            </div>

            <div className="space-y-6">
              {courses.map((course) => (
                <Card key={course.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className={`w-3 h-3 rounded-full ${course.color}`} />
                          <h3 className="text-xl font-semibold">{course.title}</h3>
                          <Badge variant="secondary">{course.difficulty}</Badge>
                        </div>
                        <p className="text-muted-foreground mb-4">{course.description}</p>
                        
                        <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {course.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <BookOpen className="h-4 w-4" />
                            {course.completed}/{course.lessons} lessons
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Link to={`/course/${course.id}`}>
                        <Button className="flex items-center gap-2">
                          <Play className="h-4 w-4" />
                          Continue Learning
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${
                      achievement.unlocked 
                        ? 'bg-success-soft/50 border-success' 
                        : 'bg-muted/50 border-muted'
                    }`}
                  >
                    <achievement.icon 
                      className={`h-5 w-5 ${
                        achievement.unlocked ? 'text-success-foreground' : 'text-muted-foreground'
                      }`} 
                    />
                    <span className={`text-sm font-medium ${
                      achievement.unlocked ? 'text-success-foreground' : 'text-muted-foreground'
                    }`}>
                      {achievement.name}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Support */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Need Support?
                </CardTitle>
                <CardDescription>
                  Get help from our team or community
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to="/support">
                  <Button variant="outline" className="w-full justify-start">
                    Contact Support
                  </Button>
                </Link>
                <Link to="/resources">
                  <Button variant="outline" className="w-full justify-start">
                    Learning Resources
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}