import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { useLocation } from "wouter";

const allQuizQuestions = [
  {
    id: 1,
    question: "What's your current experience level with AI/ML?",
    type: "experience",
    options: [
      { value: "beginner", label: "Beginner - No prior experience" },
      { value: "intermediate", label: "Intermediate - Some experience" },
      { value: "advanced", label: "Advanced - Extensive experience" },
    ],
  },
  {
    id: 2,
    question: "What's your budget for certification?",
    type: "budget",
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
    type: "timeframe",
    options: [
      { value: "part-time", label: "Part-time (< 10 hours/week)" },
      { value: "full-time", label: "Full-time (20+ hours/week)" },
      { value: "intensive", label: "Intensive (40+ hours/week)" },
    ],
  },
  {
    id: 4,
    question: "What's your primary focus?",
    type: "focus",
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
    type: "goal",
    options: [
      { value: "career-change", label: "Career Change" },
      { value: "skill-upgrade", label: "Skill Upgrade" },
      { value: "specialization", label: "Specialization" },
      { value: "research", label: "Research/Academic" },
    ],
  },
  {
    id: 6,
    question: "Which cloud platform interests you most?",
    type: "platform",
    options: [
      { value: "aws", label: "AWS" },
      { value: "gcp", label: "Google Cloud Platform" },
      { value: "azure", label: "Microsoft Azure" },
      { value: "multi", label: "Multiple platforms" },
    ],
  },
  {
    id: 7,
    question: "What's your learning style?",
    type: "style",
    options: [
      { value: "self-paced", label: "Self-paced courses" },
      { value: "instructor-led", label: "Instructor-led training" },
      { value: "hands-on", label: "Hands-on projects" },
      { value: "mixed", label: "Mixed approach" },
    ],
  },
];

const certifications = [
  { id: 1, name: "Google AI Essentials", level: "Beginner", cost: 49, focus: "generative-ai", goal: "skill-upgrade", platform: "gcp" },
  { id: 2, name: "Microsoft Azure AI Fundamentals", level: "Beginner", cost: 99, focus: "cloud-ai", goal: "career-change", platform: "azure" },
  { id: 3, name: "IBM AI Engineering Professional Certificate", level: "Intermediate", cost: 196, focus: "ml-engineering", goal: "skill-upgrade", platform: "multi" },
  { id: 4, name: "AWS Certified AI Practitioner", level: "Intermediate", cost: 100, focus: "cloud-ai", goal: "skill-upgrade", platform: "aws" },
  { id: 5, name: "Machine Learning Specialization", level: "Intermediate", cost: 147, focus: "ml-engineering", goal: "specialization", platform: "multi" },
  { id: 6, name: "Deep Learning Specialization", level: "Advanced", cost: 245, focus: "deep-learning", goal: "specialization", platform: "multi" },
  { id: 7, name: "Google Cloud Professional ML Engineer", level: "Advanced", cost: 200, focus: "cloud-ai", goal: "specialization", platform: "gcp" },
  { id: 8, name: "AWS Certified ML Specialty", level: "Advanced", cost: 300, focus: "ml-engineering", goal: "specialization", platform: "aws" },
  { id: 9, name: "Stanford AI Graduate Certificate", level: "Graduate", cost: 2500, focus: "deep-learning", goal: "research", platform: "multi" },
  { id: 10, name: "MIT Professional Certificate in ML and AI", level: "Professional", cost: 3500, focus: "ml-engineering", goal: "research", platform: "multi" },
];

export default function QuizImproved() {
  const [, setLocation] = useLocation();
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  // Shuffle questions on quiz start
  const shuffledQuestions = useMemo(() => {
    if (!quizStarted) return [];
    return [...allQuizQuestions].sort(() => Math.random() - 0.5).slice(0, 5);
  }, [quizStarted]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
  };

  const handleAnswer = (value: string) => {
    const newAnswers = {
      ...answers,
      [shuffledQuestions[currentQuestion].id]: value,
    };
    setAnswers(newAnswers);

    // Calculate score (1 point per answer)
    setScore(Object.keys(newAnswers).length);

    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const getRecommendations = () => {
    const experienceQ = shuffledQuestions.find(q => q.type === "experience");
    const focusQ = shuffledQuestions.find(q => q.type === "focus");
    const goalQ = shuffledQuestions.find(q => q.type === "goal");
    
    const experience = experienceQ ? answers[experienceQ.id] : undefined;
    const focus = focusQ ? answers[focusQ.id] : undefined;
    const goal = goalQ ? answers[goalQ.id] : undefined;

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

  if (!quizStarted) {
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

          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold text-foreground">AI Certification Quiz</h1>
              <p className="text-lg text-muted-foreground">
                Answer 5 randomized questions to get personalized certification recommendations
              </p>
            </div>

            <Card className="premium-card p-8 space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground">How It Works:</h3>
                <ul className="text-left space-y-3">
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">1.</span>
                    <span className="text-foreground">Answer 5 randomized questions about your experience, budget, and goals</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">2.</span>
                    <span className="text-foreground">Get instant personalized recommendations based on your answers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">3.</span>
                    <span className="text-foreground">See your score and detailed matching certifications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent font-bold">4.</span>
                    <span className="text-foreground">Save your favorites and compare options</span>
                  </li>
                </ul>
              </div>

              <Button
                size="lg"
                onClick={handleStartQuiz}
                className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Start Quiz
              </Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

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
              <h1 className="text-4xl font-bold text-foreground">Quiz Complete!</h1>
              <div className="space-y-2">
                <p className="text-lg text-muted-foreground">Your Score</p>
                <p className="text-5xl font-bold text-accent">{score}/5</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">Your Personalized Recommendations</h2>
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
            </div>

            <div className="text-center space-y-4">
              <Button
                size="lg"
                onClick={() => setLocation("/")}
                className="bg-accent hover:bg-accent/90"
              >
                Explore All Certifications
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  setQuizStarted(false);
                  setCurrentQuestion(0);
                  setAnswers({});
                  setShowResults(false);
                  setScore(0);
                }}
              >
                Retake Quiz
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const question = shuffledQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / shuffledQuestions.length) * 100;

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
                Question {currentQuestion + 1} of {shuffledQuestions.length}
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
              {currentQuestion === shuffledQuestions.length - 1 ? "See Results" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
