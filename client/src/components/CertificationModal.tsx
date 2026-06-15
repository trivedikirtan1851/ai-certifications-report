import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ExternalLink, BookOpen, Users, Award, Clock, DollarSign } from "lucide-react";
import { useState } from "react";

interface CertificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  certification: {
    id: number;
    name: string;
    provider: string;
    cost: number;
    duration: string;
    level: string;
    focus: string;
    careerPath: string;
    demand: string;
    color: string;
  };
  onSave?: (certId: number) => void;
  isSaved?: boolean;
}

export function CertificationModal({
  isOpen,
  onClose,
  certification,
  onSave,
  isSaved = false,
}: CertificationModalProps) {
  const [saved, setSaved] = useState(isSaved);

  const handleSave = () => {
    setSaved(!saved);
    onSave?.(certification.id);
  };

  const externalLinks: Record<string, string> = {
    "Google AI Essentials": "https://www.coursera.org/learn/google-ai-essentials",
    "Microsoft Azure AI Fundamentals (AI-900)": "https://learn.microsoft.com/en-us/training/paths/azure-ai-fundamentals/",
    "IBM AI Engineering Professional Certificate": "https://www.coursera.org/professional-certificates/ai-engineer",
    "AWS Certified AI Practitioner (AIF-C01)": "https://aws.amazon.com/certification/certified-ai-practitioner/",
    "Machine Learning Specialization (DeepLearning.AI + Stanford)": "https://www.coursera.org/specializations/machine-learning-introduction",
    "Deep Learning Specialization (DeepLearning.AI)": "https://www.coursera.org/specializations/deep-learning",
    "Google Cloud Professional Machine Learning Engineer": "https://cloud.google.com/certification/machine-learning-engineer",
    "AWS Certified Machine Learning Specialty (MLS-C01)": "https://aws.amazon.com/certification/certified-machine-learning-specialty/",
    "Artificial Intelligence Graduate Certificate (Stanford)": "https://online.stanford.edu/programs/artificial-intelligence-graduate-certificate",
    "MIT Professional Certificate in ML and AI": "https://professional.mit.edu/programs/certificates/artificial-intelligence-machine-learning",
  };

  const demandColor = {
    "Very High": "bg-green-100 text-green-800",
    "High": "bg-blue-100 text-blue-800",
    "Medium": "bg-yellow-100 text-yellow-800",
  }[certification.demand] || "bg-gray-100 text-gray-800";

  const levelColor = {
    "Beginner": "bg-emerald-100 text-emerald-800",
    "Intermediate": "bg-cyan-100 text-cyan-800",
    "Advanced": "bg-orange-100 text-orange-800",
    "Graduate": "bg-purple-100 text-purple-800",
    "Professional": "bg-red-100 text-red-800",
  }[certification.level] || "bg-gray-100 text-gray-800";

  const externalLink = externalLinks[certification.name] || "#";

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl mb-2">{certification.name}</DialogTitle>
              <DialogDescription className="text-base">{certification.provider}</DialogDescription>
            </div>
            <button
              onClick={handleSave}
              className={`p-2 rounded-full transition-colors ${
                saved
                  ? "bg-red-100 text-red-600"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Heart className={`w-5 h-5 ${saved ? "fill-current" : ""}`} />
            </button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge className={levelColor}>{certification.level}</Badge>
            <Badge className={demandColor}>{certification.demand} Demand</Badge>
          </div>

          {/* Key Information Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign className="w-4 h-4 text-accent" />
                <span className="text-sm text-gray-600">Cost</span>
              </div>
              <p className="text-2xl font-bold text-foreground">${certification.cost}</p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-sm text-gray-600">Duration</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{certification.duration}</p>
            </div>
          </div>

          {/* Focus Area */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-accent" />
              <h3 className="font-semibold text-foreground">Focus Areas</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{certification.focus}</p>
          </div>

          {/* Career Path */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-accent" />
              <h3 className="font-semibold text-foreground">Career Path</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{certification.careerPath}</p>
          </div>

          {/* Detailed Description */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4 text-accent" />
              <h3 className="font-semibold text-foreground">Who Should Take This?</h3>
            </div>
            <ul className="text-gray-700 space-y-2 list-disc list-inside">
              <li>Professionals looking to advance in AI/ML</li>
              <li>Career changers entering the tech industry</li>
              <li>Students seeking industry-recognized credentials</li>
              <li>Developers wanting to specialize in {certification.provider} services</li>
            </ul>
          </div>

          {/* Benefits */}
          <div>
            <h3 className="font-semibold text-foreground mb-2">Key Benefits</h3>
            <ul className="text-gray-700 space-y-2 list-disc list-inside">
              <li>Industry-recognized credential</li>
              <li>Enhanced career prospects</li>
              <li>Hands-on practical experience</li>
              <li>Access to learning community</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button
              size="lg"
              className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => window.open(externalLink, "_blank")}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Enroll Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
