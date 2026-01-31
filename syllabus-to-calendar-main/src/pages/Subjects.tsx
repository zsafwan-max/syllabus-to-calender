import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  Calendar,
  Clock,
  MoreVertical,
  Plus,
  FileText,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Subject {
  id: string;
  name: string;
  code: string;
  color: string;
  upcomingEvents: number;
  totalEvents: number;
  nextEvent: {
    title: string;
    date: string;
    type: "exam" | "assignment" | "quiz";
  } | null;
}

const subjects: Subject[] = [
  {
    id: "1",
    name: "Introduction to Programming",
    code: "CS 101",
    color: "bg-primary",
    upcomingEvents: 4,
    totalEvents: 12,
    nextEvent: {
      title: "Midterm Exam",
      date: "Jan 19, 2026",
      type: "exam",
    },
  },
  {
    id: "2",
    name: "Technical Writing",
    code: "ENG 201",
    color: "bg-success",
    upcomingEvents: 3,
    totalEvents: 8,
    nextEvent: {
      title: "Essay Submission",
      date: "Jan 22, 2026",
      type: "assignment",
    },
  },
  {
    id: "3",
    name: "Linear Algebra",
    code: "MATH 301",
    color: "bg-quiz",
    upcomingEvents: 5,
    totalEvents: 15,
    nextEvent: {
      title: "Quiz 3",
      date: "Jan 25, 2026",
      type: "quiz",
    },
  },
  {
    id: "4",
    name: "Mechanics",
    code: "PHY 201",
    color: "bg-warning",
    upcomingEvents: 2,
    totalEvents: 10,
    nextEvent: {
      title: "Lab Report",
      date: "Jan 28, 2026",
      type: "assignment",
    },
  },
  {
    id: "5",
    name: "World History",
    code: "HIST 101",
    color: "bg-exam",
    upcomingEvents: 1,
    totalEvents: 6,
    nextEvent: {
      title: "Research Paper",
      date: "Feb 5, 2026",
      type: "assignment",
    },
  },
  {
    id: "6",
    name: "Psychology Fundamentals",
    code: "PSY 101",
    color: "bg-info",
    upcomingEvents: 3,
    totalEvents: 9,
    nextEvent: {
      title: "Final Exam",
      date: "Mar 15, 2026",
      type: "exam",
    },
  },
];

const typeStyles = {
  exam: "text-exam",
  assignment: "text-assignment",
  quiz: "text-quiz",
};

export default function Subjects() {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Subjects</h1>
          <p className="text-muted-foreground">
            Manage your courses and view upcoming deadlines.
          </p>
        </div>
        <Button asChild>
          <Link to="/dashboard/upload">
            <Plus className="w-4 h-4" />
            Add Subject
          </Link>
        </Button>
      </div>

      {/* Subjects Grid */}
      {subjects.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <Card key={subject.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${subject.color}`} />
                    <div>
                      <CardTitle className="text-lg">{subject.code}</CardTitle>
                      <CardDescription className="mt-0.5">{subject.name}</CardDescription>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover">
                      <DropdownMenuItem>View Details</DropdownMenuItem>
                      <DropdownMenuItem>Edit Subject</DropdownMenuItem>
                      <DropdownMenuItem>Upload New Syllabus</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>{subject.upcomingEvents} upcoming</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <FileText className="w-4 h-4" />
                    <span>{subject.totalEvents} total</span>
                  </div>
                </div>

                {subject.nextEvent && (
                  <div className="p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock className={`w-4 h-4 ${typeStyles[subject.nextEvent.type]}`} />
                      <span className="text-xs text-muted-foreground uppercase font-medium">
                        Next {subject.nextEvent.type}
                      </span>
                    </div>
                    <p className="font-medium text-foreground text-sm">{subject.nextEvent.title}</p>
                    <p className="text-xs text-muted-foreground">{subject.nextEvent.date}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-16 text-center">
            <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
              <BookOpen className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No subjects yet</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Upload your first syllabus to get started. Our AI will automatically
              extract all important dates and deadlines.
            </p>
            <Button asChild>
              <Link to="/dashboard/upload">
                <Plus className="w-4 h-4" />
                Upload Syllabus
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
