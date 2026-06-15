import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useLocation } from "wouter";

const quizQuestions = [
  {
    id: 1,
    question: "What's your current experience level with AI/ML?",
    options: [
      { value: "beginner", label: "Beginner - No prior experience" },
      { value: "intermediate", label: "Intermediate - Some experience" },
      { value: "advanced", label: "Advanced - Extensive experience" },
    ],
  },
  {
    id: 2,
    question: "What's your budget for certification?",
    options: [
      { value: "free-100", label: "Free - $100" },
      { value: "100-500", label: "$100 - $500" },
      { value: "500-2000", label: "$500 - $2000" },
      { value: "2000+", label: "$2000+" },
    ],
  },
  {
    id: 3,
    question: "How much time can you dedicate?",
    options: [
      { value: "part-time", label: "Part-time (< 10 hours/week)" },
      { value: "full-time", label: "Full-time (20+ hours/week)" },
      { value: "intensive", label: "Intensive (40+ hours/week)" },
    ],
  },
  {
    id: 4,
    question: "What's your primary focus?",
    options: [
      { value: "generative-ai", label: "Generative AI & LLMs" },
      { value: "ml-engineering", label: "ML Engineering" },
      { value: "cloud-ai", label: "Cloud AI Services" },
      { value: "deep-learning", label: "Deep Learning" },
    ],
  },
  {
    id: 5,
    question: "What's your career goal?",
    options: [
      { value: "career-change", label: "Career Change" },
      { value: "skill-upgrade", label: "Skill Upgrade" },
      { value: "specialization", label: "Specialization" },
      { value: "research", label: "Research/Academic" },
    ],
  },
];

const certifications = [
  { id: 1, name: "Google AI Essentials", level: "Beginner", cost: 49, focus: "generative-ai", goal: "skill-upgrade" },
  { id: 2, name: "Microsoft Azure AI Fundamentals", level: "Beginner", cost: 99, focus: "cloud-ai", goal: "career-change" },
  { id: 3, name: "IBM AI Engineering Professional Certificate", level: "Intermediate", cost: 196, focus: "ml-engineering", goal: "skill-upgrade" },
  { id: 4, name: "AWS Certified AI Practitioner", level: "Intermediate", cost: 100, focus: "cloud-ai", goal: "skill-upgrade" },
  { id: 5, name: "Machine Learning Specialization", level: "Intermediate", cost: 147, focus: "ml-engineering", goal: "specialization" },
  { id: 6, name: "Deep Learning Specialization", level: "Advanced", cost: 245, focus: "deep-learning", goal: "specialization" },
  { id: 7, name: "Google Cloud Professional ML Engineer", level: "Advanced", cost: 200, focus: "cloud-ai", goal: "specialization" },
  { id: 8, name: "AWS Certified ML Specialty", level: "Advanced", cost: 300, focus: "ml-engineering", goal: "specialization" },
  { id: 9, name: "Stanford AI Graduate Certificate", level: "Graduate", cost: 2500, focus: "deep-learning", goal: "research" },
  { id: 10, name: "MIT Professional Certificate in ML and AI", level: "Professional", cost: 3500, focus: "ml-engineering", goal: "research" },
];

export default function Quiz() {
  const [, setLocation] = useLocation();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (value: string) => {
    setAnswers(prev => ({
      ...prev,
      [quizQuestions[currentQuestion].id]: value,
    }));

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const getRecommendations = () => {
    const experience = answers[1];
    const focus = answers[4];
    const goal = answers[5];

    return certifications.filter(cert => {
      const levelMatch = experience === "beginner" ? cert.level === "Beginner" :
                        experience === "intermediate" ? ["Intermediate", "Advanced"].includes(cert.level) :
                        ["Advanced", "Graduate", "Professional"].includes(cert.level);

      const focusMatch = cert.focus === focus;
      const goalMatch = cert.goal === goal;

      return levelMatch && (focusMatch || goalMatch);
    }).slice(0, 3);
  };

  const recommendations = getRecommendations();

  if (showResults) {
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

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4">
              <CheckCircle2 className="w-16 h-16 mx-auto text-accent" />
              <h1 className="text-4xl font-bold text-foreground">Your Personalized Recommendations</h1>
              <p className="text-lg text-muted-foreground">
                Based on your answers, here are the best certifications for you
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {recommendations.map((cert, index) => (
                <Card key={cert.id} className="premium-card p-6 space-y-4 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-sm font-semibold text-accent mb-2">#{index + 1} Match</div>
                      <h3 className="font-semibold text-foreground text-lg leading-tight">{cert.name}</h3>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Level</span>
                      <Badge>{cert.level}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Cost</span>
                      <span className="font-semibold text-foreground">${cert.cost}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    View Details
                  </Button>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button
                size="lg"
                onClick={() => setLocation("/")}
                className="bg-accent hover:bg-accent/90"
              >
                Explore All Certifications
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  const question = quizQuestions[currentQuestion];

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

        <div className="max-w-2xl mx-auto space-y-8">
          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-muted-foreground">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </h2>
              <span className="text-sm font-semibold text-accent">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <Card className="premium-card p-8 space-y-6">
            <h3 className="text-2xl font-bold text-foreground">{question.question}</h3>

            <div className="space-y-3">
              {question.options.map(option => (
                <button
                  key={option.value}
                  onClick={() => handleAnswer(option.value)}
                  className="w-full p-4 text-left border-2 border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-border group-hover:border-accent transition-colors" />
                    <span className="font-medium text-foreground group-hover:text-accent transition-colors">
                      {option.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </Card>

          {/* Navigation */}
          <div className="flex gap-4 justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>
            <Button
              disabled={!answers[question.id]}
              className="bg-accent hover:bg-accent/90"
            >
              {currentQuestion === quizQuestions.length - 1 ? "See Results" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
