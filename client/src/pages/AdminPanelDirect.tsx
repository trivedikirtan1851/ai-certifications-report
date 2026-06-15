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
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState<"overview" | "certifications" | "reviews">("overview");
  const [editingCert, setEditingCert] = useState<typeof certifications[0] | null>(null);
  const adminName = "Kirtan";

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="container py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setLocation("/")}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
            </div>
            <Badge className="bg-accent">{adminName}</Badge>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="flex gap-4 mb-8 border-b border-border pb-4">
          {["overview", "certifications", "reviews"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-4 py-2 font-semibold capitalize transition-colors ${
                activeTab === tab ? "text-accent border-b-2 border-accent" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-4 gap-4">
              {adminStats.map((stat, i) => (
                <Card key={i} className="premium-card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                    </div>
                    <div className="text-4xl">{typeof stat.icon === "string" ? stat.icon : "📊"}</div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="premium-card p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6">Recent Reviews</h2>
              <div className="space-y-4">
                {recentReviews.map(review => (
                  <div key={review.id} className="border-b border-border pb-4 last:border-b-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-semibold text-foreground">{review.user}</p>
                        <p className="text-sm text-muted-foreground">{review.certification}</p>
                        <p className="text-sm text-foreground mt-2">{review.review}</p>
                      </div>
                      <Badge className="bg-accent">{review.rating}⭐</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === "certifications" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Manage Certifications</h2>
              <Button className="bg-accent hover:bg-accent/90">
                <Plus className="w-4 h-4 mr-2" />
                Add Certification
              </Button>
            </div>

            <div className="space-y-4">
              {certifications.map(cert => (
                <Card key={cert.id} className="premium-card p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{cert.name}</h3>
                      <p className="text-sm text-muted-foreground">{cert.provider}</p>
                      <div className="flex gap-4 mt-2 text-sm">
                        <span>${cert.cost}</span>
                        <span>{cert.duration}</span>
                        <Badge variant="outline">{cert.level}</Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-foreground">Review Moderation</h2>
            <div className="space-y-4">
              {recentReviews.map(review => (
                <Card key={review.id} className="premium-card p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{review.user}</p>
                      <p className="text-sm text-muted-foreground">{review.certification}</p>
                      <p className="text-sm text-foreground mt-2">{review.review}</p>
                      <div className="flex gap-2 mt-2">
                        <Badge className="bg-yellow-500">Rating: {review.rating}/5</Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="text-green-600">
                        Approve
                      </Button>
                      <Button variant="outline" size="sm" className="text-red-600">
                        Reject
                      </Button>
                    </div>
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
