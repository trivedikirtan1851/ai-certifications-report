import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Trash2, ArrowLeft, BookOpen } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

const certifications = [
  { id: 1, name: "Google AI Essentials", provider: "Google", cost: 49, duration: "<10 hours", level: "Beginner", color: "#8dd3c7" },
  { id: 2, name: "Microsoft Azure AI Fundamentals (AI-900)", provider: "Microsoft", cost: 99, duration: "30-40 hours", level: "Beginner", color: "#4a90e2" },
  { id: 3, name: "IBM AI Engineering Professional Certificate", provider: "IBM", cost: 196, duration: "4-6 months", level: "Intermediate", color: "#f5a623" },
  { id: 4, name: "AWS Certified AI Practitioner (AIF-C01)", provider: "AWS", cost: 100, duration: "40-60 hours", level: "Intermediate", color: "#ff9500" },
  { id: 5, name: "Machine Learning Specialization (DeepLearning.AI + Stanford)", provider: "DeepLearning.AI", cost: 147, duration: "3 months", level: "Intermediate", color: "#7ed321" },
  { id: 6, name: "Deep Learning Specialization (DeepLearning.AI)", provider: "DeepLearning.AI", cost: 245, duration: "5 months", level: "Advanced", color: "#50e3c2" },
  { id: 7, name: "Google Cloud Professional Machine Learning Engineer", provider: "Google Cloud", cost: 200, duration: "100-150 hours", level: "Advanced", color: "#8dd3c7" },
  { id: 8, name: "AWS Certified Machine Learning Specialty (MLS-C01)", provider: "AWS", cost: 300, duration: "100+ hours", level: "Advanced", color: "#ff9500" },
  { id: 9, name: "Artificial Intelligence Graduate Certificate (Stanford)", provider: "Stanford University", cost: 2500, duration: "Variable", level: "Graduate", color: "#d0021b" },
  { id: 10, name: "MIT Professional Certificate in ML and AI", provider: "MIT", cost: 3500, duration: "16 days", level: "Professional", color: "#4a4a4a" },
];

export default function SavedCertifications() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [savedCerts, setSavedCerts] = useState<number[]>([1, 3, 5]);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState<number[]>([]);

  const saved = certifications.filter(c => savedCerts.includes(c.id));

  const handleRemove = (id: number) => {
    setSavedCerts(prev => prev.filter(cid => cid !== id));
  };

  const handleCompareToggle = (id: number) => {
    setSelectedForCompare(prev =>
      prev.includes(id) ? prev.filter(cid => cid !== id) : [...prev, id]
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Please Login</h1>
          <p className="text-muted-foreground">You need to login to view your saved certifications</p>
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
              <div>
                <h1 className="text-3xl font-bold text-foreground">My Saved Certifications</h1>
                <p className="text-muted-foreground">{saved.length} certification{saved.length !== 1 ? 's' : ''} saved</p>
              </div>
            </div>
            {saved.length > 1 && (
              <Button
                onClick={() => setCompareMode(!compareMode)}
                variant={compareMode ? "default" : "outline"}
                className={compareMode ? "bg-accent" : ""}
              >
                {compareMode ? "Done Comparing" : "Compare"}
              </Button>
            )}
          </div>
        </div>
      </div>

      <div className="container py-12">
        {saved.length === 0 ? (
          <div className="text-center space-y-6 py-20">
            <BookOpen className="w-16 h-16 mx-auto text-muted-foreground opacity-50" />
            <h2 className="text-2xl font-bold text-foreground">No Saved Certifications</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Start exploring certifications and click the heart icon to save your favorites!
            </p>
            <Button onClick={() => setLocation("/")} className="bg-accent">
              Explore Certifications
            </Button>
          </div>
        ) : compareMode && selectedForCompare.length > 0 ? (
          // Comparison View
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-foreground">Comparing {selectedForCompare.length} Certifications</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 font-semibold text-foreground">Attribute</th>
                    {certifications.filter(c => selectedForCompare.includes(c.id)).map(cert => (
                      <th key={cert.id} className="text-left p-4 font-semibold text-foreground">
                        {cert.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-gray-50">
                    <td className="p-4 font-semibold text-foreground">Provider</td>
                    {certifications.filter(c => selectedForCompare.includes(c.id)).map(cert => (
                      <td key={cert.id} className="p-4 text-foreground">{cert.provider}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-border hover:bg-gray-50">
                    <td className="p-4 font-semibold text-foreground">Cost</td>
                    {certifications.filter(c => selectedForCompare.includes(c.id)).map(cert => (
                      <td key={cert.id} className="p-4 text-foreground">${cert.cost}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-border hover:bg-gray-50">
                    <td className="p-4 font-semibold text-foreground">Duration</td>
                    {certifications.filter(c => selectedForCompare.includes(c.id)).map(cert => (
                      <td key={cert.id} className="p-4 text-foreground">{cert.duration}</td>
                    ))}
                  </tr>
                  <tr className="border-b border-border hover:bg-gray-50">
                    <td className="p-4 font-semibold text-foreground">Level</td>
                    {certifications.filter(c => selectedForCompare.includes(c.id)).map(cert => (
                      <td key={cert.id} className="p-4">
                        <Badge>{cert.level}</Badge>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          // Grid View
          <div className="space-y-6">
            {compareMode && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800">
                  Select up to 3 certifications to compare. Selected: {selectedForCompare.length}
                </p>
              </div>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {saved.map(cert => (
                <Card
                  key={cert.id}
                  className={`premium-card overflow-hidden transition-all ${
                    compareMode && selectedForCompare.includes(cert.id)
                      ? "ring-2 ring-accent"
                      : ""
                  }`}
                >
                  <div className="h-1" style={{ backgroundColor: cert.color }} />

                  <div className="p-6 space-y-4">
                    {compareMode && (
                      <input
                        type="checkbox"
                        checked={selectedForCompare.includes(cert.id)}
                        onChange={() => handleCompareToggle(cert.id)}
                        disabled={selectedForCompare.length >= 3 && !selectedForCompare.includes(cert.id)}
                        className="w-4 h-4 cursor-pointer"
                      />
                    )}

                    <div>
                      <h3 className="font-semibold text-foreground leading-tight text-lg">{cert.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{cert.provider}</p>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge>{cert.level}</Badge>
                      <span className="text-sm font-semibold text-foreground">${cert.cost}</span>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      ⏱️ {cert.duration}
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-border">
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
                        onClick={() => handleRemove(cert.id)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 bg-accent hover:bg-accent/90"
                      >
                        View Details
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
