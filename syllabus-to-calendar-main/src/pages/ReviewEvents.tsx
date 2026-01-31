import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2,
  Calendar,
  Loader2,
  Edit2,
  Trash2,
  Sparkles,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ExtractedEvent {
  id: string;
  date: string;
  type: "exam" | "assignment" | "quiz";
  subject: string;
  description: string;
  selected: boolean;
}

const mockEvents: ExtractedEvent[] = [
  {
    id: "1",
    date: "2026-01-19",
    type: "exam",
    subject: "CS 101",
    description: "Midterm Examination - Chapters 1-5",
    selected: true,
  },
  {
    id: "2",
    date: "2026-01-22",
    type: "assignment",
    subject: "CS 101",
    description: "Programming Assignment #3 - Data Structures",
    selected: true,
  },
  {
    id: "3",
    date: "2026-01-28",
    type: "quiz",
    subject: "CS 101",
    description: "Quiz 4 - Algorithms Basics",
    selected: true,
  },
  {
    id: "4",
    date: "2026-02-05",
    type: "assignment",
    subject: "CS 101",
    description: "Programming Assignment #4 - Trees and Graphs",
    selected: true,
  },
  {
    id: "5",
    date: "2026-02-15",
    type: "quiz",
    subject: "CS 101",
    description: "Quiz 5 - Sorting Algorithms",
    selected: true,
  },
  {
    id: "6",
    date: "2026-03-10",
    type: "exam",
    subject: "CS 101",
    description: "Final Examination - Comprehensive",
    selected: true,
  },
];

const typeStyles = {
  exam: "bg-exam/10 text-exam border-exam/30",
  assignment: "bg-assignment/10 text-assignment border-assignment/30",
  quiz: "bg-quiz/10 text-quiz border-quiz/30",
};

const typeLabels = {
  exam: "Exam",
  assignment: "Assignment",
  quiz: "Quiz",
};

export default function ReviewEvents() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [events, setEvents] = useState<ExtractedEvent[]>(mockEvents);
  const [isSaving, setIsSaving] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const toggleEvent = (id: string) => {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, selected: !event.selected } : event
      )
    );
  };

  const toggleAll = (checked: boolean) => {
    setEvents(events.map((event) => ({ ...event, selected: checked })));
  };

  const selectedCount = events.filter((e) => e.selected).length;

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSaving(false);
    toast({
      title: "Events Saved",
      description: `${selectedCount} events have been saved to your account.`,
    });
    navigate("/dashboard");
  };

  const handleSync = async () => {
    setIsSyncing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSyncing(false);
    toast({
      title: "Synced to Google Calendar",
      description: `${selectedCount} events have been added to your calendar.`,
    });
    navigate("/dashboard");
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium text-primary">AI Extraction Complete</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground">Review Extracted Events</h1>
          <p className="text-muted-foreground">
            Review and confirm the events extracted from your syllabus.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleSave} disabled={isSaving || selectedCount === 0}>
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                Confirm & Save
              </>
            )}
          </Button>
          <Button onClick={handleSync} disabled={isSyncing || selectedCount === 0}>
            {isSyncing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <Calendar className="w-4 h-4" />
                Sync to Google Calendar
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Summary Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">{events.length}</div>
              <p className="text-sm text-muted-foreground">Total Events Found</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">{selectedCount}</div>
              <p className="text-sm text-muted-foreground">Selected Events</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">
                {events.filter((e) => e.type === "exam").length}
              </div>
              <p className="text-sm text-muted-foreground">Exams Detected</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Events Table */}
      <Card>
        <CardHeader>
          <CardTitle>Extracted Events</CardTitle>
          <CardDescription>
            Select the events you want to add to your calendar. You can edit or remove events as needed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedCount === events.length}
                    onCheckedChange={(checked) => toggleAll(checked as boolean)}
                  />
                </TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead className="hidden md:table-cell">Description</TableHead>
                <TableHead className="w-24">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((event) => (
                <TableRow key={event.id} className={!event.selected ? "opacity-50" : ""}>
                  <TableCell>
                    <Checkbox
                      checked={event.selected}
                      onCheckedChange={() => toggleEvent(event.id)}
                    />
                  </TableCell>
                  <TableCell className="font-medium">{formatDate(event.date)}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={typeStyles[event.type]}>
                      {typeLabels[event.type]}
                    </Badge>
                  </TableCell>
                  <TableCell>{event.subject}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">
                    {event.description}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
