import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

import { 
  MapPin, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Camera, 
  TrendingUp, 
  Users,
  AlertCircle
} from "lucide-react";
import heroCity from "@/assets/hero-city.png";
import issueStreetlight from "@/assets/issue-streetlight.png";
import issuePothole from "@/assets/issue-pothole.png";
import issuePark from "@/assets/issue-park.png";

const Index = () => {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);


  const stats = [
    { label: "Issues Resolved", value: "1,247", icon: CheckCircle2 },
    { label: "In Progress", value: "89", icon: Clock },
    { label: "Active Citizens", value: "5,632", icon: Users },
    { label: "Urgent Issues", value: "23", icon: AlertCircle },
  ];

  const steps = [
    {
      icon: Camera,
      title: "Report Issues",
      description: "Take a photo, add location details, and submit community issues directly to your local government.",
    },
    {
      icon: TrendingUp,
      title: "Track Progress",
      description: "Follow your reports in real-time and receive updates as officials work to resolve community issues.",
    },
    {
      icon: CheckCircle2,
      title: "See Results",
      description: "Celebrate completed projects and see the positive impact of community engagement in action.",
    },
  ];

  const recentReports = [
    {
      id: 1,
      title: "Broken Streetlight",
      description: "Main Street intersection needs immediate attention for safety concerns.",
      location: "Main St & Oak Ave",
      status: "urgent" as const,
      time: "2 hours ago",
      image: issueStreetlight,
    },
    {
      id: 2,
      title: "Road Pothole",
      description: "Large pothole causing damage to vehicles on busy residential street.",
      location: "Elm Street",
      status: "progress" as const,
      time: "1 day ago",
      image: issuePothole,
    },
    {
      id: 3,
      title: "Park Maintenance",
      description: "Playground equipment has been repaired and is now safe for children.",
      location: "Central Park",
      status: "resolved" as const,
      time: "3 days ago",
      image: issuePark,
    },
  ];

  const getStatusBadge = (status: "urgent" | "progress" | "resolved") => {
    const variants = {
      urgent: { variant: "urgent" as const, label: "Urgent" },
      progress: { variant: "progress" as const, label: "In Progress" },
      resolved: { variant: "resolved" as const, label: "Resolved" },
    };
    return variants[status];
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <MapPin className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">CivicConnect</span>
          </Link>
          <div className="flex items-center gap-4">
            {/* <Link to="/auth">
              <Button variant="ghost">Sign In</Button>
            </Link> */}
            <div className="flex items-center gap-4">
              {!isLoggedIn ? (
                <Link to="/auth">
                  <Button variant="ghost">Sign In</Button>
                </Link>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => {
                    localStorage.removeItem("token");
                    setIsLoggedIn(false);
                  }}
                >
                  Logout
                </Button>
              )}

            <Link to="/report">
              <Button>Report Issue</Button>
            </Link>
          </div>

            {/* <Link to="/report">
              <Button>Report Issue</Button>
            </Link> */}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section relative overflow-hidden py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-in space-y-8">
              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
                Building Better Communities Together
              </h1>
              <p className="text-lg text-primary-foreground/80 md:text-xl">
                Report issues, track progress, and engage with your local government for positive change in your neighborhood.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link to="/report">
                  <Button variant="hero" size="xl">
                    Report an Issue
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="heroOutline" size="xl">
                    View Progress
                  </Button>
                </Link>
              </div>
            </div>
            <div className="animate-slide-up hidden lg:block" style={{ animationDelay: "0.2s" }}>
              <img
                src={heroCity}
                alt="Modern city with engaged community"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-b bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="animate-slide-up text-center"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-foreground md:text-4xl">
              How CivicConnect Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Simple steps to make your community better
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className="animate-slide-up rounded-2xl border bg-card p-8 text-center shadow-md transition-shadow hover:shadow-lg"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-3 text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Reports */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <div>
              <h2 className="mb-2 text-3xl font-bold text-foreground md:text-4xl">
                Recent Community Reports
              </h2>
            </div>
            <Link to="/dashboard">
              <Button variant="outline">View All Reports</Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recentReports.map((report, index) => {
              const statusInfo = getStatusBadge(report.status);
              return (
                <div
                  key={report.id}
                  className="animate-slide-up group overflow-hidden rounded-2xl border bg-card shadow-md transition-all hover:shadow-xl"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={report.image}
                      alt={report.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                      <span className="rounded-full bg-background/80 px-2 py-0.5 text-xs text-foreground backdrop-blur-sm">
                        {report.time}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="mb-2 text-lg font-semibold text-foreground">
                      {report.title}
                    </h3>
                    <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                      {report.description}
                    </p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {report.location}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero-section py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground md:text-4xl">
            Ready to Make a Difference?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            Join thousands of citizens working together to improve our community. Your voice matters.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/auth">
              <Button variant="hero" size="xl">
                Get Started Today
              </Button>
            </Link>
            <Button variant="heroOutline" size="xl">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">CivicConnect</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 CivicConnect. Building better communities together.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
