import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ChevronDown, TrendingUp, Clock, DollarSign, Target } from "lucide-react";
import { CertificationModal } from "@/components/CertificationModal";
import { useLocation } from "wouter";

/**
 * Design System: Asymmetric Knowledge Hub
 * - Warm neutral palette with vibrant teal accents
 * - Playfair Display for headings, Inter for body
 * - Asymmetric layouts with staggered elements
 * - Premium shadows and subtle depth
 */

const certifications = [
  {
    id: 1,
    name: "Google AI Essentials",
    provider: "Google",
    cost: 49,
    duration: "<10 hours",
    level: "Beginner",
    focus: "Generative AI, Prompt Engineering",
    careerPath: "General AI Awareness",
    demand: "Very High",
    color: "#8dd3c7",
  },
  {
    id: 2,
    name: "Microsoft Azure AI Fundamentals (AI-900)",
    provider: "Microsoft",
    cost: 99,
    duration: "30-40 hours",
    level: "Beginner",
    focus: "Core AI Concepts, Azure Services",
    careerPath: "Azure Cloud AI",
    demand: "Very High",
    color: "#4a90e2",
  },
  {
    id: 3,
    name: "IBM AI Engineering Professional Certificate",
    provider: "IBM",
    cost: 196,
    duration: "4-6 months",
    level: "Intermediate",
    focus: "Machine Learning, Deep Learning",
    careerPath: "ML Engineer",
    demand: "High",
    color: "#f5a623",
  },
  {
    id: 4,
    name: "AWS Certified AI Practitioner (AIF-C01)",
    provider: "AWS",
    cost: 100,
    duration: "40-60 hours",
    level: "Intermediate",
    focus: "AI/ML Basics, AWS Services",
    careerPath: "AWS Cloud Development",
    demand: "High",
    color: "#ff9500",
  },
  {
    id: 5,
    name: "Machine Learning Specialization (DeepLearning.AI + Stanford)",
    provider: "DeepLearning.AI",
    cost: 147,
    duration: "3 months",
    level: "Intermediate",
    focus: "Supervised Learning, Neural Networks",
    careerPath: "ML Engineer",
    demand: "High",
    color: "#7ed321",
  },
  {
    id: 6,
    name: "Deep Learning Specialization (DeepLearning.AI)",
    provider: "DeepLearning.AI",
    cost: 245,
    duration: "5 months",
    level: "Advanced",
    focus: "Neural Networks, CNNs, RNNs, NLP",
    careerPath: "Deep Learning Engineer",
    demand: "High",
    color: "#50e3c2",
  },
  {
    id: 7,
    name: "Google Cloud Professional Machine Learning Engineer",
    provider: "Google Cloud",
    cost: 200,
    duration: "100-150 hours",
    level: "Advanced",
    focus: "ML Solutions Design, Production Systems",
    careerPath: "Senior ML Engineer",
    demand: "Medium",
    color: "#8dd3c7",
  },
  {
    id: 8,
    name: "AWS Certified Machine Learning Specialty (MLS-C01)",
    provider: "AWS",
    cost: 300,
    duration: "100+ hours",
    level: "Advanced",
    focus: "ML Algorithms, SageMaker",
    careerPath: "Senior ML Engineer",
    demand: "Medium",
    color: "#ff9500",
  },
  {
    id: 9,
    name: "Artificial Intelligence Graduate Certificate (Stanford)",
    provider: "Stanford University",
    cost: 2500,
    duration: "Variable",
    level: "Graduate",
    focus: "AI Principles, Robotics, NLP",
    careerPath: "AI Research",
    demand: "Medium",
    color: "#d0021b",
  },
  {
    id: 10,
    name: "MIT Professional Certificate in ML and AI",
    provider: "MIT",
    cost: 3500,
    duration: "16 days",
    level: "Professional",
    focus: "ML for Big Data, Advanced Topics",
    careerPath: "ML Specialist",
    demand: "Medium",
    color: "#4a4a4a",
  },
];

const costData = [
  { name: "Free-$100", value: 2, fill: "#8dd3c7" },
  { name: "$100-$300", value: 3, fill: "#4a90e2" },
  { name: "$300-$1000", value: 2, fill: "#f5a623" },
  { name: "$1000+", value: 3, fill: "#d0021b" },
];

const durationData = [
  { name: "<1 month", beginner: 2, intermediate: 1, advanced: 0, professional: 0 },
  { name: "1-3 months", beginner: 0, intermediate: 2, advanced: 0, professional: 0 },
  { name: "3-6 months", beginner: 0, intermediate: 1, advanced: 1, professional: 0 },
  { name: "6+ months", beginner: 0, intermediate: 0, advanced: 1, professional: 2 },
];

const demandData = [
  { name: "Very High", value: 2 },
  { name: "High", value: 5 },
  { name: "Medium", value: 3 },
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"cost" | "duration" | "demand">("demand");
  const [selectedCert, setSelectedCert] = useState<typeof certifications[0] | null>(null);
  const [savedCerts, setSavedCerts] = useState<number[]>([]);

  const filteredCertifications = useMemo(() => {
    let filtered = certifications;
    if (selectedLevel !== "all") {
      filtered = filtered.filter((cert) => cert.level.toLowerCase() === selectedLevel.toLowerCase());
    }
    return filtered.sort((a, b) => {
      if (sortBy === "cost") return a.cost - b.cost;
      if (sortBy === "duration") {
        const durationMap: Record<string, number> = {
          "<10 hours": 0.5,
          "30-40 hours": 1,
          "40-60 hours": 1.5,
          "<1 month": 2,
          "3 months": 3,
          "4-6 months": 5,
          "5 months": 5,
          "100-150 hours": 7,
          "100+ hours": 7,
          "16 days": 0.5,
          "Variable": 12,
        };
        return (durationMap[a.duration] || 0) - (durationMap[b.duration] || 0);
      }
      if (sortBy === "demand") {
        const demandMap: Record<string, number> = {
          "Very High": 3,
          "High": 2,
          "Medium": 1,
        };
        return (demandMap[b.demand] || 0) - (demandMap[a.demand] || 0);
      }
      return 0;
    });
  }, [selectedLevel, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section - Asymmetric Layout */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background image */}
        <div
          className="absolute inset-0 z-0 opacity-40"
          style={{
            backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663762501650/DwFYaJNHveEGswpzHMApE5/hero-background-gz2xrca7jEQ3wYnKqxPHhi.webp')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Content */}
            <div className="space-y-6">
              <div className="accent-bar-left">
                <p className="text-sm font-semibold text-accent uppercase tracking-widest">AI Certification Guide 2026</p>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">Find Your AI Certification Path</h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                Comprehensive research on the top 10 AI certifications recognized by employers. Compare costs, duration, and career impact to make an informed decision.
              </p>
              <div className="flex gap-4 pt-4 flex-wrap">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => setLocation("/quiz")}>
                  Take Quiz
                  <ChevronDown className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => setLocation("/saved")}>
                  My Saved Certifications
                </Button>
                <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10" onClick={() => setLocation("/login")}>
                  Sign In
                </Button>
              </div>
            </div>

            {/* Right side - Stats Cards */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="premium-card p-6 space-y-2 md:translate-y-8">
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Total Certifications</span>
                </div>
                <p className="text-3xl font-bold text-foreground">10</p>
              </div>
              <div className="premium-card p-6 space-y-2">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Cost Range</span>
                </div>
                <p className="text-3xl font-bold text-foreground">$49-$3.5K</p>
              </div>
              <div className="premium-card p-6 space-y-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Duration</span>
                </div>
                <p className="text-3xl font-bold text-foreground">10hrs-6mo</p>
              </div>
              <div className="premium-card p-6 space-y-2 md:translate-y-8">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Demand Level</span>
                </div>
                <p className="text-3xl font-bold text-foreground">Very High</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container">
          <div className="accent-bar-left mb-12">
            <h2 className="text-4xl font-bold text-foreground">Market Overview</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cost Distribution */}
            <div className="premium-card p-8">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Cost Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie data={costData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                    {costData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Duration by Level */}
            <div className="premium-card p-8 md:translate-y-6">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Duration by Level</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={durationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="beginner" stackId="a" fill="#8dd3c7" />
                  <Bar dataKey="intermediate" stackId="a" fill="#4a90e2" />
                  <Bar dataKey="advanced" stackId="a" fill="#f5a623" />
                  <Bar dataKey="professional" stackId="a" fill="#d0021b" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Demand Levels */}
            <div className="premium-card p-8">
              <h3 className="text-xl font-semibold mb-6 text-foreground">Employer Demand</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={demandData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#8dd3c7" strokeWidth={3} dot={{ fill: "#8dd3c7", r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Catalog */}
      <section className="py-20">
        <div className="container">
          <div className="accent-bar-left mb-12">
            <h2 className="text-4xl font-bold text-foreground">Top 10 AI Certifications</h2>
            <p className="text-muted-foreground mt-2">Detailed comparison and insights for each certification</p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex gap-2 flex-wrap">
              <Button
                variant={selectedLevel === "all" ? "default" : "outline"}
                onClick={() => setSelectedLevel("all")}
                className={selectedLevel === "all" ? "bg-accent" : ""}
              >
                All Levels
              </Button>
              {["Beginner", "Intermediate", "Advanced", "Graduate", "Professional"].map((level) => (
                <Button
                  key={level}
                  variant={selectedLevel === level.toLowerCase() ? "default" : "outline"}
                  onClick={() => setSelectedLevel(level.toLowerCase())}
                  className={selectedLevel === level.toLowerCase() ? "bg-accent" : ""}
                >
                  {level}
                </Button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <Tabs defaultValue="demand" className="mb-8" onValueChange={(value) => setSortBy(value as "cost" | "duration" | "demand")}>
            <TabsList>
              <TabsTrigger value="demand">By Demand</TabsTrigger>
              <TabsTrigger value="cost">By Cost</TabsTrigger>
              <TabsTrigger value="duration">By Duration</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Certification Cards Grid */}
          <div className="staggered-grid md:grid-cols-2 lg:grid-cols-3">
            {filteredCertifications.map((cert) => (
              <div key={cert.id} className="premium-card overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                {/* Provider Badge */}
                <div className="h-1" style={{ backgroundColor: cert.color }} />

                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground leading-tight text-lg">{cert.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{cert.provider}</p>
                    </div>
                    <Badge className="bg-accent text-accent-foreground shrink-0">{cert.level}</Badge>
                  </div>

                  {/* Key Info */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-3 text-sm">
                      <DollarSign className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-semibold">${cert.cost}</span>
                      <span className="text-muted-foreground">cost</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Clock className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-semibold">{cert.duration}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <TrendingUp className="w-4 h-4 text-accent" />
                      <span className="text-foreground font-semibold">{cert.demand}</span>
                      <span className="text-muted-foreground">demand</span>
                    </div>
                  </div>

                  {/* Focus Area */}
                  <div className="pt-3 border-t border-border">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Focus</p>
                    <p className="text-sm text-foreground">{cert.focus}</p>
                  </div>

                  {/* Career Path */}
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-2">Career Path</p>
                    <p className="text-sm text-foreground font-medium">{cert.careerPath}</p>
                  </div>

                  {/* CTA */}
                  <Button
                    variant="outline"
                    className="w-full mt-4 border-accent text-accent hover:bg-accent/10"
                    onClick={() => setSelectedCert(cert)}
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-accent/10 to-secondary/10">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl font-bold text-foreground">Ready to Start Your AI Journey?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the certification that aligns with your career goals and start building expertise in artificial intelligence today.
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" onClick={() => setLocation("/compare")}>
              Compare All Certifications
            </Button>
            <Button size="lg" variant="outline" onClick={() => {
              const content = `AI CERTIFICATIONS GUIDE 2026\n${'='.repeat(50)}\n\n` +
                certifications.map((c, i) =>
                  `${i+1}. ${c.name}\n   Provider: ${c.provider}\n   Cost: $${c.cost}\n   Duration: ${c.duration}\n   Level: ${c.level}\n   Focus: ${c.focus}\n   Career Path: ${c.careerPath}\n   Demand: ${c.demand}\n`
                ).join('\n') +
                `\n${'='.repeat(50)}\nSource: AI Certifications Report 2026\nGenerated: ${new Date().toLocaleDateString()}`;
              const blob = new Blob([content], { type: 'text/plain' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'AI_Certifications_Guide_2026.txt';
              a.click();
              URL.revokeObjectURL(url);
            }}>
              Download Guide
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-white/30 backdrop-blur-sm">
        <div className="container">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div>
              <img src="https://d2xsxph8kpxj0f.cloudfront.net/310519663762501650/DwFYaJNHveEGswpzHMApE5/logo-mark-Dgx3k9fy2qEuDnRxWtPLZU.webp" alt="AI Certifications" className="w-12 h-12 mb-3" />
              <p className="text-sm text-muted-foreground">Your guide to AI certification success</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">By Level</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Beginner</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Intermediate</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Advanced</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">By Provider</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Google</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">AWS</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Microsoft</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Admin</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/admin" className="hover:text-accent transition-colors">Admin Panel</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-colors">Comparison Guide</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Career Paths</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 AI Certifications Report. Research-backed insights for career growth.</p>
          </div>
        </div>
      </footer>

      {/* Certification Modal */}
      {selectedCert && (
        <CertificationModal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          certification={selectedCert}
          onSave={(certId) => {
            setSavedCerts((prev) =>
              prev.includes(certId) ? prev.filter((id) => id !== certId) : [...prev, certId]
            );
          }}
          isSaved={savedCerts.includes(selectedCert.id)}
        />
      )}
    </div>
  );
}
