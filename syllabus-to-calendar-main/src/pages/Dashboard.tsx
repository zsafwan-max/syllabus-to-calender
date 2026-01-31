import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BookOpen,
  Calendar,
  Clock,
  Upload,
  ArrowRight,
  TrendingUp,
  Bell,
} from "lucide-react";

const stats = [
  {
    title: "Total Subjects",
    value: "6",
    change: "+2 this semester",
    icon: BookOpen,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    title: "Upcoming Deadlines",
    value: "12",
    change: "Next 30 days",
    icon: Clock,
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    title: "Next Event",
    value: "3 days",
    change: "CS 101 Midterm",
    icon: Calendar,
    color: "text-exam",
    bg: "bg-exam/10",
  },
];

const upcomingEvents = [
  {
    id: 1,
    title: "Midterm Exam",
    subject: "CS 101 - Intro to Programming",
    date: "Jan 19, 2026",
    time: "9:00 AM",
    type: "exam" as const,
  },
  {
    id: 2,
    title: "Essay Submission",
    subject: "ENG 201 - Technical Writing",
    date: "Jan 22, 2026",
    time: "11:59 PM",
    type: "assignment" as const,
  },
  {
    id: 3,
    title: "Quiz 3",
    subject: "MATH 301 - Linear Algebra",
    date: "Jan 25, 2026",
    time: "In class",
    type: "quiz" as const,
  },
  {
    id: 4,
    title: "Lab Report",
    subject: "PHY 201 - Mechanics",
    date: "Jan 28, 2026",
    time: "5:00 PM",
    type: "assignment" as const,
  },
];

const typeStyles = {
  exam: "bg-exam/10 text-exam border-exam/20",
  assignment: "bg-assignment/10 text-assignment border-assignment/20",
  quiz: "bg-quiz/10 text-quiz border-quiz/20",
};

export default function Dashboard() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, John! Here's your academic overview.</p>
        </div>
        <Button asChild>
          <Link to="/dashboard/upload">
            <Upload className="w-4 h-4" />
            Upload Syllabus
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-foreground">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upcoming Events */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Your next deadlines and exams</CardDescription>
            </div>
            <Button variant="ghost" size="sm" asChild>
              <Link to="/dashboard/calendar">
                View all
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <div className={`w-12 h-12 rounded-lg border ${typeStyles[event.type]} flex items-center justify-center shrink-0`}>
                    <span className="font-bold text-sm">
                      {event.date.split(" ")[1].replace(",", "")}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-foreground truncate">{event.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{event.subject}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-medium text-foreground">{event.date}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks at your fingertips</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/dashboard/upload">
                <Upload className="w-4 h-4" />
                Upload New Syllabus
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/dashboard/subjects">
                <BookOpen className="w-4 h-4" />
                View All Subjects
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/dashboard/calendar">
                <Calendar className="w-4 h-4" />
                Calendar Settings
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Bell className="w-4 h-4" />
              Notification Preferences
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
