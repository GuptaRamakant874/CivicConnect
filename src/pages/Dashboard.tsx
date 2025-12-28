import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  MapPin,
  LayoutDashboard,
  FileText,
  Building2,
  BarChart3,
  Settings,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  Timer,
  MoreHorizontal,
  Download,
  ChevronDown,
  Menu,
} from "lucide-react";
import { useState } from "react";

const Dashboard = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: FileText, label: "Reports", path: "/dashboard/reports" },
    { icon: Building2, label: "Departments", path: "/dashboard/departments" },
    { icon: BarChart3, label: "Analytics", path: "/dashboard/analytics" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  ];

  const stats = [
    { label: "Total Reports", value: "1,247", icon: FileText, trend: "+12%" },
    { label: "Pending Issues", value: "89", icon: Clock, color: "text-warning" },
    { label: "In Progress", value: "156", icon: Timer, color: "text-primary" },
    { label: "Resolved", value: "1,002", icon: CheckCircle2, color: "text-success" },
    { label: "Avg Resolution", value: "3.2d", icon: TrendingUp },
  ];

  const issues = [
    {
      id: "#1247",
      title: "Pothole on Main Street",
      category: "Road",
      location: "Main St & 5th Ave",
      status: "pending" as const,
      date: "Jan 15, 2024",
      department: "Public Works",
    },
    {
      id: "#1246",
      title: "Broken Streetlight",
      category: "Lighting",
      location: "Oak Ave",
      status: "progress" as const,
      date: "Jan 14, 2024",
      department: "Utilities",
    },
    {
      id: "#1245",
      title: "Garbage Overflow",
      category: "Waste",
      location: "Park Rd",
      status: "resolved" as const,
      date: "Jan 13, 2024",
      department: "Sanitation",
    },
  ];

  const categoryData = [
    { label: "Roads", value: 45, color: "bg-primary" },
    { label: "Garbage", value: 25, color: "bg-success" },
    { label: "Lights", value: 20, color: "bg-warning" },
    { label: "Water", value: 10, color: "bg-destructive" },
  ];

  const getStatusBadge = (status: "pending" | "progress" | "resolved") => {
    const variants = {
      pending: { variant: "pending" as const, label: "Pending" },
      progress: { variant: "progress" as const, label: "In Progress" },
      resolved: { variant: "resolved" as const, label: "Resolved" },
    };
    return variants[status];
  };

  return (
    <div className="flex min-h-screen bg-secondary/30">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r bg-card transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="border-b p-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <MapPin className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">CivicConnect</span>
            </Link>
          </div>
          <nav className="flex-1 p-4">
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b bg-background">
          <div className="flex h-16 items-center justify-between px-4 md:px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="rounded-lg p-2 hover:bg-accent lg:hidden"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-xl font-bold text-foreground">Dashboard Overview</h1>
                <p className="text-sm text-muted-foreground">
                  Monitor and manage civic issues across the city
                </p>
              </div>
            </div>
            <Link to="/report">
              <Button>Report Issue</Button>
            </Link>
          </div>
        </header>

        <div className="p-4 md:p-6">
          {/* Stats Grid */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border bg-card p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{stat.label}</span>
                  <stat.icon className={`h-5 w-5 ${stat.color || "text-muted-foreground"}`} />
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                  {stat.trend && (
                    <span className="text-xs text-success">{stat.trend}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Issue Heatmap Placeholder */}
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Issue Heatmap</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Last 7 days
                    <ChevronDown className="ml-1 h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    Filter
                  </Button>
                </div>
              </div>
              <div className="flex h-64 items-center justify-center rounded-lg bg-gradient-to-br from-primary/5 to-primary/20">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-12 w-12 text-primary/50" />
                  <p className="text-sm text-muted-foreground">Interactive map view</p>
                </div>
              </div>
              <div className="mt-4 flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-destructive" />
                  <span className="text-xs text-muted-foreground">Potholes</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-success" />
                  <span className="text-xs text-muted-foreground">Garbage</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-warning" />
                  <span className="text-xs text-muted-foreground">Streetlight</span>
                </div>
              </div>
            </div>

            {/* Quick Analytics */}
            <div className="space-y-6">
              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <h3 className="mb-4 font-semibold text-foreground">Issues by Category</h3>
                <div className="space-y-4">
                  {categoryData.map((item) => (
                    <div key={item.label}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="text-foreground">{item.label}</span>
                        <span className="text-muted-foreground">{item.value}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full ${item.color} transition-all`}
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border bg-card p-6 shadow-sm">
                <h3 className="mb-4 font-semibold text-foreground">Department Performance</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Public Works</p>
                    <p className="text-2xl font-bold text-foreground">94%</p>
                  </div>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
                    <CheckCircle2 className="h-8 w-8 text-success" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Latest Issues Table */}
          <div className="mt-6 rounded-xl border bg-card shadow-sm">
            <div className="flex items-center justify-between border-b p-4">
              <h3 className="font-semibold text-foreground">Latest Issues</h3>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  Bulk Actions
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  Export
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-3 text-left">
                      <Checkbox />
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      ID / Title
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Category
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Location
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Date
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Department
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {issues.map((issue) => {
                    const statusInfo = getStatusBadge(issue.status);
                    return (
                      <tr key={issue.id} className="border-b last:border-0">
                        <td className="px-4 py-4">
                          <Checkbox />
                        </td>
                        <td className="px-4 py-4">
                          <div>
                            <span className="text-xs text-muted-foreground">{issue.id}</span>
                            <p className="font-medium text-foreground">{issue.title}</p>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-foreground">{issue.category}</td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">
                          {issue.location}
                        </td>
                        <td className="px-4 py-4">
                          <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
                        </td>
                        <td className="px-4 py-4 text-sm text-muted-foreground">{issue.date}</td>
                        <td className="px-4 py-4 text-sm text-foreground">{issue.department}</td>
                        <td className="px-4 py-4">
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
