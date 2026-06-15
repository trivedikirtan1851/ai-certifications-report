import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, FileText, CheckCircle2 } from "lucide-react";
import { useLocation } from "wouter";

const certifications = [
  { id: 1, name: "Google AI Essentials", provider: "Google", cost: 49, duration: "<10 hours", level: "Beginner", focus: "Generative AI", demand: "Very High" },
  { id: 2, name: "Microsoft Azure AI Fundamentals", provider: "Microsoft", cost: 99, duration: "30-40 hours", level: "Beginner", focus: "Cloud AI", demand: "Very High" },
  { id: 3, name: "IBM AI Engineering", provider: "IBM", cost: 196, duration: "4-6 months", level: "Intermediate", focus: "ML Engineering", demand: "High" },
  { id: 4, name: "AWS Certified AI Practitioner", provider: "AWS", cost: 100, duration: "40-60 hours", level: "Intermediate", focus: "Cloud AI", demand: "High" },
  { id: 5, name: "Machine Learning Specialization", provider: "DeepLearning.AI", cost: 147, duration: "3 months", level: "Intermediate", focus: "ML Engineering", demand: "High" },
  { id: 6, name: "Deep Learning Specialization", provider: "DeepLearning.AI", cost: 245, duration: "5 months", level: "Advanced", focus: "Deep Learning", demand: "High" },
  { id: 7, name: "Google Cloud Professional ML Engineer", provider: "Google Cloud", cost: 200, duration: "100-150 hours", level: "Advanced", focus: "Cloud AI", demand: "Medium" },
  { id: 8, name: "AWS Certified ML Specialty", provider: "AWS", cost: 300, duration: "100+ hours", level: "Advanced", focus: "ML Engineering", demand: "Medium" },
  { id: 9, name: "Stanford AI Graduate Certificate", provider: "Stanford", cost: 2500, duration: "Variable", level: "Graduate", focus: "AI Research", demand: "Medium" },
  { id: 10, name: "MIT Professional Certificate", provider: "MIT", cost: 3500, duration: "16 days", level: "Professional", focus: "ML Specialist", demand: "Medium" },
];

const comparisonAttributes = [
  { key: "provider", label: "Provider" },
  { key: "cost", label: "Cost" },
  { key: "duration", label: "Duration" },
  { key: "level", label: "Level" },
  { key: "focus", label: "Focus Area" },
  { key: "demand", label: "Employer Demand" },
];

export default function CompareAll() {
  const [, setLocation] = useLocation();
  const [selectedCerts, setSelectedCerts] = useState<number[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  const handleSelectCert = (id: number) => {
    if (selectedCerts.includes(id)) {
      setSelectedCerts(selectedCerts.filter(c => c !== id));
    } else if (selectedCerts.length < 5) {
      setSelectedCerts([...selectedCerts, id]);
    }
  };

  const handleDownloadGuide = () => {
    const guide = `
AI CERTIFICATIONS COMPARISON GUIDE 2026
========================================

Selected Certifications for Comparison:
${selectedCerts.map(id => {
  const cert = certifications.find(c => c.id === id);
  return `
${cert?.name}
Provider: ${cert?.provider}
Cost: $${cert?.cost}
Duration: ${cert?.duration}
Level: ${cert?.level}
Focus: ${cert?.focus}
Demand: ${cert?.demand}
`;
}).join('\n')}

COMPARISON SUMMARY
==================

Cost Analysis:
${selectedCerts.map(id => {
  const cert = certifications.find(c => c.id === id);
  return `${cert?.name}: $${cert?.cost}`;
}).join('\n')}

Duration Analysis:
${selectedCerts.map(id => {
  const cert = certifications.find(c => c.id === id);
  return `${cert?.name}: ${cert?.duration}`;
}).join('\n')}

Level Distribution:
${selectedCerts.map(id => {
  const cert = certifications.find(c => c.id === id);
  return `${cert?.name}: ${cert?.level}`;
}).join('\n')}

RECOMMENDATIONS
===============

1. Consider your budget and time availability
2. Match your career goals with the focus area
3. Check employer demand in your region
4. Review prerequisites for each certification
5. Plan your learning timeline

For more information, visit the official provider websites.

Generated: ${new Date().toLocaleDateString()}
    `;

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(guide));
    element.setAttribute('download', 'AI_Certifications_Guide.txt');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const selectedCertData = certifications.filter(c => selectedCerts.includes(c.id));

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-12">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLocation("/")}
          className="mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

        <div className="space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Compare All Certifications</h1>
            <p className="text-lg text-muted-foreground">
              Select up to 5 certifications to compare side-by-side
            </p>
          </div>

          {/* Selection Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">
              Select Certifications ({selectedCerts.length}/5)
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map(cert => (
                <Card
                  key={cert.id}
                  onClick={() => handleSelectCert(cert.id)}
                  className={`premium-card p-4 cursor-pointer transition-all ${
                    selectedCerts.includes(cert.id)
                      ? "ring-2 ring-accent bg-accent/5"
                      : "hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-sm leading-tight mb-2">
                        {cert.name}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3">{cert.provider}</p>
                      <div className="flex flex-wrap gap-1">
                        <Badge className="text-xs">{cert.level}</Badge>
                        <Badge variant="outline" className="text-xs">${cert.cost}</Badge>
                      </div>
                    </div>
                    {selectedCerts.includes(cert.id) && (
                      <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                    )}
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Comparison Table */}
          {selectedCerts.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-foreground">Comparison Table</h2>
                <Button
                  onClick={() => handleDownloadGuide()}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Guide
                </Button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left p-4 font-semibold text-foreground">Attribute</th>
                      {selectedCertData.map(cert => (
                        <th key={cert.id} className="text-left p-4 font-semibold text-foreground max-w-xs">
                          <div className="text-sm leading-tight">{cert.name}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonAttributes.map(attr => (
                      <tr key={attr.key} className="border-b border-border hover:bg-gray-50">
                        <td className="p-4 font-semibold text-foreground">{attr.label}</td>
                        {selectedCertData.map(cert => (
                          <td key={cert.id} className="p-4 text-foreground">
                            {attr.key === "cost" ? `$${cert[attr.key as keyof typeof cert]}` : String(cert[attr.key as keyof typeof cert])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Cost Summary */}
              <Card className="premium-card p-6 space-y-4">
                <h3 className="font-semibold text-foreground">Cost Summary</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Total Investment</p>
                    <p className="text-3xl font-bold text-accent">
                      ${selectedCertData.reduce((sum, cert) => sum + cert.cost, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Average Cost</p>
                    <p className="text-3xl font-bold text-foreground">
                      ${Math.round(selectedCertData.reduce((sum, cert) => sum + cert.cost, 0) / selectedCertData.length)}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Download Section */}
              <Card className="premium-card p-6 space-y-4 bg-accent/5 border-accent/20">
                <div className="flex items-start gap-4">
                  <FileText className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-foreground">Download Comparison Guide</h3>
                    <p className="text-sm text-muted-foreground">
                      Get a detailed PDF guide with all comparison details, recommendations, and next steps
                    </p>
                    <Button
                      onClick={() => handleDownloadGuide()}
                      className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download as Text File
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Empty State */}
          {selectedCerts.length === 0 && (
            <Card className="premium-card p-12 text-center space-y-4">
              <p className="text-lg text-muted-foreground">Select certifications to start comparing</p>
              <p className="text-sm text-muted-foreground">You can compare up to 5 certifications at a time</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
