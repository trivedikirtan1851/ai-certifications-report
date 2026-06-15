import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plus, Edit2, Trash2, Users, MessageSquare, BarChart3 } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

const adminStats = [
  { label: "Total Users", value: "1,234", icon: Users },
  { label: "Saved Certifications", value: "5,678", icon: "📌" },
  { label: "Total Reviews", value: "892", icon: MessageSquare },
  { label: "Quiz Completions", value: "2,456", icon: BarChart3 },
];

const certifications = [
  { id: 1, name: "Google AI Essentials", provider: "Google", cost: 49, duration: "<10 hours", level: "Beginner" },
  { id: 2, name: "Microsoft Azure AI Fundamentals (AI-900)", provider: "Microsoft", cost: 99, duration: "30-40 hours", level: "Beginner" },
  { id: 3, name: "IBM AI Engineering Professional Certificate", provider: "IBM", cost: 196, duration: "4-6 months", level: "Intermediate" },
  { id: 4, name: "AWS Certified AI Practitioner (AIF-C01)", provider: "AWS", cost: 100, duration: "40-60 hours", level: "Intermediate" },
  { id: 5, name: "Machine Learning Specialization", provider: "DeepLearning.AI", cost: 147, duration: "3 months", level: "Intermediate" },
];

const recentReviews = [
  { id: 1, user: "John Doe", certification: "Google AI Essentials", rating: 5, review: "Great introductory course!" },
  { id: 2, user: "Jane Smith", certification: "AWS Certified AI Practitioner", rating: 4, review: "Good content, challenging exam" },
  { id: 3, user: "Mike Johnson", certification: "Deep Learning Specialization", rating: 5, review: "Comprehensive and well-structured" },
];

export default function AdminPanel() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"overview" | "certifications" | "reviews">("overview");
  const [editingCert, setEditingCert] = useState<typeof certifications[0] | null>(null);

  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Access Denied</h1>
          <p className="text-muted-foreground">You need admin privileges to access this page</p>
          <Button onClick={() => setLocation("/")} className="bg-accent">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLocation("/")}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
            </div>
            <Badge className="bg-accent">{user?.name}</Badge>
          </div>
        </div>
      </div>

      <div className="container py-12">
        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border pb-4">
          {["overview", "certifications", "reviews"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-semibold capitalize transition-colors ${
                activeTab === tab
                  ? "text-accent border-b-2 border-accent"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-foreground">Dashboard Overview</h2>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-6">
              {adminStats.map((stat, index) => (
                <Card key={index} className="premium-card p-6 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <div className="text-2xl">
                      {typeof stat.icon === "string" ? stat.icon : <stat.icon className="w-5 h-5 text-accent" />}
                    </div>
                  </div>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </Card>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="premium-card p-6 space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-foreground">New user signup</span>
                    <span className="text-xs text-muted-foreground">2 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-foreground">New review posted</span>
                    <span className="text-xs text-muted-foreground">4 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-foreground">Quiz completed</span>
                    <span className="text-xs text-muted-foreground">6 hours ago</span>
                  </div>
                </div>
              </Card>

              <Card className="premium-card p-6 space-y-4">
                <h3 className="text-xl font-semibold text-foreground">System Health</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">Database</span>
                    <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">API Server</span>
                    <Badge className="bg-green-100 text-green-800">Running</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">Storage</span>
                    <Badge className="bg-green-100 text-green-800">Available</Badge>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Certifications Tab */}
        {activeTab === "certifications" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-foreground">Manage Certifications</h2>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Plus className="w-4 h-4 mr-2" />
                Add Certification
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold text-foreground">Name</th>
                    <th className="text-left p-4 font-semibold text-foreground">Provider</th>
                    <th className="text-left p-4 font-semibold text-foreground">Cost</th>
                    <th className="text-left p-4 font-semibold text-foreground">Level</th>
                    <th className="text-left p-4 font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {certifications.map(cert => (
                    <tr key={cert.id} className="border-b border-border hover:bg-gray-50">
                      <td className="p-4 text-foreground font-medium">{cert.name}</td>
                      <td className="p-4 text-foreground">{cert.provider}</td>
                      <td className="p-4 text-foreground">${cert.cost}</td>
                      <td className="p-4">
                        <Badge>{cert.level}</Badge>
                      </td>
                      <td className="p-4 flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingCert(cert)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 border-red-200"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Manage Reviews</h2>

            <div className="space-y-4">
              {recentReviews.map(review => (
                <Card key={review.id} className="premium-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-foreground">{review.user}</h3>
                      <p className="text-sm text-muted-foreground">{review.certification}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={i < review.rating ? "text-yellow-400" : "text-gray-300"}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-foreground mb-4">{review.review}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 border-red-200">
                      Reject
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
