import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Calendar,
  CheckCircle2,
  XCircle,
  Loader2,
  RefreshCw,
  Bell,
  Clock,
  Settings,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function CalendarSync() {
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [settings, setSettings] = useState({
    autoSync: true,
    examReminders: true,
    assignmentReminders: true,
    quizReminders: true,
    reminderTime: "1day",
  });

  const handleConnect = async () => {
    setIsConnecting(true);
    // Simulate OAuth flow
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsConnecting(false);
    setIsConnected(true);
    toast({
      title: "Connected Successfully",
      description: "Your Google Calendar is now connected.",
    });
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    toast({
      title: "Disconnected",
      description: "Your Google Calendar has been disconnected.",
    });
  };

  const handleSync = async () => {
    setIsSyncing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSyncing(false);
    toast({
      title: "Sync Complete",
      description: "All events have been synced to your calendar.",
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Calendar Sync</h1>
        <p className="text-muted-foreground">
          Connect and sync your events with Google Calendar.
        </p>
      </div>

      {/* Connection Status Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center">
                <svg className="w-7 h-7" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
              </div>
              <div>
                <CardTitle>Google Calendar</CardTitle>
                <CardDescription>
                  Sync your events to Google Calendar
                </CardDescription>
              </div>
            </div>
            <Badge
              variant="outline"
              className={
                isConnected
                  ? "bg-success/10 text-success border-success/30"
                  : "bg-muted text-muted-foreground"
              }
            >
              {isConnected ? (
                <>
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Connected
                </>
              ) : (
                <>
                  <XCircle className="w-3 h-3 mr-1" />
                  Not Connected
                </>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {!isConnected ? (
            <div className="text-center py-6">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Connect Your Calendar
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Connect your Google Calendar to automatically sync your academic
                deadlines and receive reminders.
              </p>
              <Button onClick={handleConnect} disabled={isConnecting}>
                {isConnecting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    Connect Google Calendar
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div>
                    <p className="font-medium text-foreground">john@university.edu</p>
                    <p className="text-sm text-muted-foreground">Last synced: 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={handleSync} disabled={isSyncing}>
                    {isSyncing ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4" />
                    )}
                    Sync Now
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleDisconnect}>
                    Disconnect
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Sync Settings */}
      {isConnected && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Sync Settings
            </CardTitle>
            <CardDescription>
              Configure how events are synced to your calendar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label htmlFor="auto-sync">Auto Sync</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically sync new events when uploaded
                </p>
              </div>
              <Switch
                id="auto-sync"
                checked={settings.autoSync}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, autoSync: checked })
                }
              />
            </div>

            <div className="border-t pt-6">
              <h4 className="font-medium text-foreground mb-4 flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Reminder Notifications
              </h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="exam-reminders" className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-exam" />
                    Exam Reminders
                  </Label>
                  <Switch
                    id="exam-reminders"
                    checked={settings.examReminders}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, examReminders: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="assignment-reminders" className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-assignment" />
                    Assignment Reminders
                  </Label>
                  <Switch
                    id="assignment-reminders"
                    checked={settings.assignmentReminders}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, assignmentReminders: checked })
                    }
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="quiz-reminders" className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-quiz" />
                    Quiz Reminders
                  </Label>
                  <Switch
                    id="quiz-reminders"
                    checked={settings.quizReminders}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, quizReminders: checked })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="border-t pt-6">
              <h4 className="font-medium text-foreground mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Reminder Timing
              </h4>
              <div className="grid grid-cols-3 gap-3">
                {["1hour", "1day", "3days"].map((time) => (
                  <Button
                    key={time}
                    variant={settings.reminderTime === time ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSettings({ ...settings, reminderTime: time })}
                  >
                    {time === "1hour" && "1 Hour Before"}
                    {time === "1day" && "1 Day Before"}
                    {time === "3days" && "3 Days Before"}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
