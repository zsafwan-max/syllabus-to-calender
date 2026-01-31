import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LandingNavbar } from "@/components/layout/LandingNavbar";
import {
  Upload,
  Brain,
  CalendarCheck,
  Sparkles,
  Clock,
  Bell,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: Upload,
    title: "Upload Syllabus",
    description: "Simply upload your course syllabus as a PDF or image. Our system handles the rest.",
  },
  {
    icon: Brain,
    title: "AI Extraction",
    description: "Our AI automatically identifies all exams, assignments, quizzes, and deadlines.",
  },
  {
    icon: CalendarCheck,
    title: "Sync to Calendar",
    description: "One-click sync to Google Calendar with smart reminders before each deadline.",
  },
];

const benefits = [
  "Never miss a deadline again",
  "Save hours of manual data entry",
  "Automatic reminder notifications",
  "Works with any syllabus format",
  "Supports multiple subjects",
  "Free to get started",
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-quiz/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              AI-Powered Academic Planning
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Turn Your Syllabus Into a{" "}
              <span className="text-primary">Smart Calendar</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Upload your course syllabus and let AI extract all important dates.
              Automatically sync exams, assignments, and quizzes to your Google Calendar.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <Button variant="hero" size="xl" asChild>
                <Link to="/signup">
                  Get Started Free
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex items-center justify-center gap-8 text-muted-foreground animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Setup in 2 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                <span className="text-sm">Smart reminders</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three simple steps to never miss a deadline again
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="relative bg-card rounded-2xl p-8 shadow-lg border hover:shadow-xl transition-all duration-300 group"
              >
                <div className="absolute -top-4 left-8 w-8 h-8 gradient-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {index + 1}
                </div>
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Focus on Learning,<br />Not Planning
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                SyllabusSync takes the stress out of academic planning. Let our AI handle
                the tedious work while you focus on what matters most.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-quiz/20 p-8 flex items-center justify-center">
                <div className="w-full max-w-xs space-y-4">
                  {/* Mock calendar cards */}
                  <div className="bg-card rounded-xl p-4 shadow-lg border animate-float">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-exam/10 rounded-lg flex items-center justify-center">
                        <span className="text-exam font-bold text-sm">15</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">Midterm Exam</p>
                        <p className="text-xs text-muted-foreground">CS 101 - 9:00 AM</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-card rounded-xl p-4 shadow-lg border animate-float" style={{ animationDelay: "0.5s" }}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-assignment/10 rounded-lg flex items-center justify-center">
                        <span className="text-assignment font-bold text-sm">18</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">Essay Due</p>
                        <p className="text-xs text-muted-foreground">ENG 201 - 11:59 PM</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-card rounded-xl p-4 shadow-lg border animate-float" style={{ animationDelay: "1s" }}>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-quiz/10 rounded-lg flex items-center justify-center">
                        <span className="text-quiz font-bold text-sm">22</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">Quiz 3</p>
                        <p className="text-xs text-muted-foreground">MATH 301 - In class</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-2xl mx-auto text-center text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Ace Your Semester?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Join thousands of students who never miss a deadline.
              Start syncing your syllabus today.
            </p>
            <Button size="xl" variant="secondary" asChild>
              <Link to="/signup">
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
                <CalendarCheck className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">SyllabusSync</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 SyllabusSync. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
