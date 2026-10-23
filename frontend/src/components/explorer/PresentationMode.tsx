import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Database,
  Flame,
  Layers,
  Lightbulb,
  Maximize2,
  MonitorPlay,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Split,
  Target,
  X,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface PresentationModeProps {
  onClose: () => void;
  onJumpToChapter: (chapterIndex: number) => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  onClose,
  onJumpToChapter,
}) => {
  const [presentationPath, setPresentationPath] = useState<"quick" | "complete">("quick");
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [showNotes, setShowNotes] = useState<boolean>(true);

  // Quick Slides (6 high-impact slides, ~5 mins)
  const quickSlides = [
    {
      id: "q1",
      chapterNum: 1,
      title: "1. The Industrial Problem: Unplanned Machine Breakdowns",
      subtitle: "Why Calendar Maintenance Fails & Predictive Intelligence Matters",
      badge: "Problem Statement",
      talkingPoints: [
        "Welcome professors and colleagues. Unplanned downtime in CNC milling costs thousands per hour.",
        "Traditional preventive maintenance replaces components on a calendar schedule, wasting healthy parts or failing to catch unexpected stress.",
        "MachineGuard AI uses machine telemetry to estimate failure risk in advance, advising technicians before catastrophic damage occurs.",
      ],
      highlights: [
        { label: "Target Application", val: "Industrial CNC Milling Machines" },
        { label: "Goal", val: "Predictive Failure Risk Scoring" },
        { label: "Role", val: "Decision-Support Prototype" },
      ],
    },
    {
      id: "q2",
      chapterNum: 2,
      title: "2. The Benchmark Dataset & Severe Class Imbalance",
      subtitle: "10,000 Synthetic Operational Records (UCI Dataset 601)",
      badge: "Data Reality",
      talkingPoints: [
        "We utilized the UCI AI4I 2020 Predictive Maintenance benchmark dataset containing 10,000 records.",
        "Crucial reality: 9,661 records are nominal (96.61%) and only 339 are machine failures (3.39%).",
        "A naive baseline predicting 'Normal' achieves 96.60% accuracy while missing 100% of failures. That is why we evaluate with Precision, Recall, and F1.",
      ],
      highlights: [
        { label: "Total Samples", val: "10,000 Machining Cycles" },
        { label: "Nominal Cycles", val: "9,661 (96.61%)" },
        { label: "Failure Events", val: "339 (3.39%)" },
      ],
    },
    {
      id: "q3",
      chapterNum: 4,
      title: "3. Physics-Informed Feature Engineering",
      subtitle: "Deriving Thermodynamics and Kinematics from Raw Inputs",
      badge: "Domain Intelligence",
      talkingPoints: [
        "Rather than inventing arbitrary heuristic rules, we derived three physical signals from first principles:",
        "1. Temperature Difference: Process - Air temperature (identifies heat dissipation stress).",
        "2. Mechanical Power: (Torque * RPM * 2*pi) / 60,000 in kW (identifies motor overloads & stalls).",
        "3. Wear-Load: Tool Wear * Torque (captures abrasive insert fracture risks).",
      ],
      highlights: [
        { label: "Delta T Formula", val: "T_process - T_air (K)" },
        { label: "Power Formula", val: "(Torque * RPM * 2π) / 60,000 (kW)" },
        { label: "Wear-Load Formula", val: "Tool Wear * Torque (min*Nm)" },
      ],
    },
    {
      id: "q4",
      chapterNum: 7,
      title: "4. Model Selection: Random Forest vs Logistic Regression",
      subtitle: "Ablation Study on 1,500 Held-Out Validation Records",
      badge: "Empirical Validation",
      talkingPoints: [
        "We tested linear vs tree-based models across original and engineered feature sets.",
        "Random Forest with engineered features achieved a validation F1 of 0.8155, outperforming Logistic Regression (0.2867) by over 184%.",
        "Adding engineered features slashed Random Forest false alarms by 61.5% and boosted PR-AUC to 0.8479.",
      ],
      highlights: [
        { label: "LogReg Baseline F1", val: "0.2867 (194 False Alarms)" },
        { label: "Random Forest F1", val: "0.8155 (10 False Alarms)" },
        { label: "Ensemble Size", val: "150 Decision Trees" },
      ],
    },
    {
      id: "q5",
      chapterNum: 8,
      title: "5. Final Test Evaluation: 98.80% Accuracy & 0.8235 F1",
      subtitle: "Evaluated on 1,500 Completely Untouched Test Samples",
      badge: "Final Performance",
      talkingPoints: [
        "Evaluated strictly on the untouched test partition (1,449 normal, 51 failures) at the validation-tuned 0.56 threshold:",
        "Test Accuracy: 98.80% | Precision: 82.35% | Recall: 82.35% | F1-Score: 0.8235.",
        "In the confusion matrix: 1,440 normal machines cleared, only 9 false alarms, 9 missed failures, and 42 catastrophic breakdowns caught in advance.",
      ],
      highlights: [
        { label: "Test F1-Score", val: "0.8235 (82.35%)" },
        { label: "ROC-AUC / PR-AUC", val: "0.9876 / 0.8905" },
        { label: "Confusion Matrix", val: "TN=1440, FP=9, FN=9, TP=42" },
      ],
    },
    {
      id: "q6",
      chapterNum: 12,
      title: "6. Production Architecture & Limitations",
      subtitle: "FastAPI + React Deployment & Real-World Safety Protocol",
      badge: "Conclusion",
      talkingPoints: [
        "The complete system is deployed: React 18 on Vercel communicating with an in-memory FastAPI backend on Render.",
        "We emphasize scientific honesty: the dataset is a synthetic benchmark and the model is an advisory tool.",
        "For real factory adoption, we recommend 60 days of parallel shadow testing before automated integration.",
      ],
      highlights: [
        { label: "Backend Latency", val: "Sub-5ms Inference" },
        { label: "Deployment", val: "FastAPI + React + Vercel + Render" },
        { label: "Recommendation", val: "Human-in-the-Loop Advisory" },
      ],
    },
  ];

  // Complete Slides (12 comprehensive slides, ~12-15 mins)
  const completeSlides = [
    quickSlides[0],
    quickSlides[1],
    {
      id: "c3",
      chapterNum: 3,
      title: "3. Preprocessing & Strict Target Leakage Isolation",
      subtitle: "Enforcing Zero Contamination from Post-Failure Flags",
      badge: "Data Hygiene",
      talkingPoints: [
        "Data leakage is like giving a student the exam answer key before the test.",
        "Columns TWF, HDF, PWF, OSF, and RNF are post-failure symptom flags. If passed into training, the model achieves fake 99.9% accuracy.",
        "We strictly excluded them along with UDI and Product ID. Categorical Type is one-hot encoded into Type_M and Type_H.",
      ],
      highlights: [
        { label: "Excluded Leakage", val: "TWF, HDF, PWF, OSF, RNF" },
        { label: "Excluded IDs", val: "UDI, Product ID" },
        { label: "Preprocessing Fit", val: "Strictly on 70% Train Only" },
      ],
    },
    quickSlides[2],
    {
      id: "c5",
      chapterNum: 5,
      title: "5. Stratified 70/15/15 Splitting & Model Persistence",
      subtitle: "Protecting Validation and Test Partitions from Snooping",
      badge: "Scientific Splitting",
      talkingPoints: [
        "We partitioned the 10,000 records into 70% Train (7,000), 15% Validation (1,500), and 15% Test (1,500).",
        "Stratification guarantees that all partitions preserve the exact ~3.39% rare failure rate.",
        "Training fits the trees and scalers; Validation selects models and tunes thresholds; Test is locked until final evaluation.",
      ],
      highlights: [
        { label: "Train Partition", val: "7,000 Records (237 Failures)" },
        { label: "Validation Partition", val: "1,500 Records (51 Failures)" },
        { label: "Test Partition", val: "1,500 Records (51 Failures)" },
      ],
    },
    {
      id: "c6",
      chapterNum: 6,
      title: "6. Algorithmic Principles: Sigmoid vs Ensemble Bagging",
      subtitle: "Why Random Forest Captures Complex Industrial Stress",
      badge: "Algorithmic Mechanics",
      talkingPoints: [
        "Logistic Regression maps a linear combination through the sigmoid curve: P = 1 / (1 + e^-z).",
        "A Decision Tree recursively partitions feature space using Gini impurity.",
        "Random Forest averages 150 bagged decision trees to eliminate variance and model nonlinear interactions.",
      ],
      highlights: [
        { label: "Logistic Regression", val: "Linear Boundary Baseline" },
        { label: "Random Forest", val: "150 Trees • max_depth=12" },
        { label: "Class Weight", val: "Balanced Bootstrap Weights" },
      ],
    },
    quickSlides[3],
    {
      id: "c8",
      chapterNum: 9,
      title: "8. Threshold Optimization: Shifting from 0.50 to 0.56",
      subtitle: "Validation-Guided Tuning to Slash Costly False Alarms",
      badge: "Threshold Lab",
      talkingPoints: [
        "In imbalanced classification, the arbitrary 0.50 cutoff is suboptimal.",
        "On the validation set, shifting threshold to 0.56 reduced false alarms by 40% (from 10 to 6 FP).",
        "Validation precision jumped from 80.77% to 87.23% while retaining 80.39% failure recall and peaking F1 at 0.8367.",
      ],
      highlights: [
        { label: "Default 0.50 Val F1", val: "0.8155 (10 False Alarms)" },
        { label: "Optimal 0.56 Val F1", val: "0.8367 (6 False Alarms)" },
        { label: "False Alarm Reduction", val: "-40% False Positives" },
      ],
    },
    quickSlides[4],
    {
      id: "c10",
      chapterNum: 11,
      title: "10. Feature Importance: Engineered Signals Drive 40.4%",
      subtitle: "Interpreting What Matters Most Inside the Forest",
      badge: "Interpretability",
      talkingPoints: [
        "Rotational Speed (20.10%), Mechanical Power (19.43%), and Torque (18.14%) are the top 3 features.",
        "Our three domain-engineered features account for 40.40% of the model's total discriminatory power.",
        "High feature importance indicates predictive value in the model, not pure physical causation.",
      ],
      highlights: [
        { label: "Top Feature", val: "Rotational Speed (20.10%)" },
        { label: "Engineered Importance", val: "40.40% of Total Gini Gain" },
        { label: "Machine Type Impact", val: "< 1.0% (Physics Dominates)" },
      ],
    },
    quickSlides[5],
    {
      id: "c12",
      chapterNum: 13,
      title: "12. Viva Defence Summary & Key Takeaways",
      subtitle: "Essential Answers for Academic Evaluation",
      badge: "Viva Defense",
      talkingPoints: [
        "1. Why not accuracy? Because majority-class baseline gets 96.6% with 0% failure recall.",
        "2. Why Random Forest? Slashed false alarms by 61.5% and boosted validation F1 to 0.8155.",
        "3. Did you test on real sensors? It is a synthetic benchmark prototype designed for decision support.",
      ],
      highlights: [
        { label: "Target F1", val: "0.8235 on Test Set" },
        { label: "Architecture", val: "FastAPI + React + Scikit-Learn" },
        { label: "Viva Confidence", val: "100% Prepared" },
      ],
    },
  ];

  const slides = presentationPath === "quick" ? quickSlides : completeSlides;
  const currentSlide = slides[currentSlideIndex] || slides[0];

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "Space") {
        setCurrentSlideIndex((prev) => Math.min(slides.length - 1, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentSlideIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [slides.length, onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 text-white flex flex-col overflow-hidden select-none">
      {/* Top Presentation Bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <MonitorPlay className="w-5 h-5 text-blue-400" />
          <div>
            <h1 className="text-sm font-bold tracking-tight text-white">
              MachineGuard AI Presentation
            </h1>
            <p className="text-[11px] text-slate-400">
              {presentationPath === "quick"
                ? "Quick Walkthrough (~5 Minutes)"
                : "Complete Project Defense (~12–15 Minutes)"}
            </p>
          </div>
        </div>

        {/* Path Selector & Exit */}
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-lg border border-slate-700 p-0.5 bg-slate-800 text-xs">
            <button
              type="button"
              onClick={() => {
                setPresentationPath("quick");
                setCurrentSlideIndex(0);
              }}
              className={`px-3 py-1 rounded-md transition-colors ${
                presentationPath === "quick"
                  ? "bg-blue-600 text-white font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              5-Min Quick Path
            </button>
            <button
              type="button"
              onClick={() => {
                setPresentationPath("complete");
                setCurrentSlideIndex(0);
              }}
              className={`px-3 py-1 rounded-md transition-colors ${
                presentationPath === "complete"
                  ? "bg-blue-600 text-white font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              12-Min Full Defense
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowNotes(!showNotes)}
            className={`px-3 py-1 rounded-lg border text-xs font-semibold transition-colors ${
              showNotes
                ? "border-blue-500 bg-blue-500/20 text-blue-300"
                : "border-slate-700 text-slate-400 hover:text-white"
            }`}
          >
            {showNotes ? "Hide Presenter Notes" : "Show Presenter Notes"}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Exit Presentation (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Slide Canvas */}
      <main className="flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full px-6 py-4 overflow-y-auto">
        <div className="space-y-6">
          {/* Slide Header */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                {currentSlide.badge}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Slide {currentSlideIndex + 1} of {slides.length}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {currentSlide.title}
            </h2>
            <p className="text-base text-slate-300 font-medium">
              {currentSlide.subtitle}
            </p>
          </div>

          {/* Key Metric Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {currentSlide.highlights.map((h, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border border-slate-800 bg-slate-800/60 backdrop-blur-sm space-y-1"
              >
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                  {h.label}
                </span>
                <span className="text-lg font-extrabold text-blue-400 font-mono block">
                  {h.val}
                </span>
              </div>
            ))}
          </div>

          {/* Presenter Notes Section */}
          {showNotes && (
            <div className="p-5 rounded-xl border border-blue-500/30 bg-blue-950/40 backdrop-blur-md space-y-2.5 text-blue-100 animate-fade-in">
              <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-blue-400">
                <Lightbulb className="w-4 h-4" />
                <span>Presenter Talking Points (Say this out loud to professors):</span>
              </div>
              <ul className="text-sm space-y-2 list-disc list-inside leading-relaxed text-slate-200">
                {currentSlide.talkingPoints.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Quick jump to chapter */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
            <span>Linked to Chapter #{currentSlide.chapterNum}</span>
            <button
              type="button"
              onClick={() => {
                onJumpToChapter(currentSlide.chapterNum);
                onClose();
              }}
              className="text-blue-400 hover:text-blue-300 font-semibold"
            >
              Open Interactive Chapter {currentSlide.chapterNum} Lab →
            </button>
          </div>
        </div>
      </main>

      {/* Bottom Presentation Controls Bar */}
      <footer className="border-t border-slate-800 bg-slate-950 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentSlideIndex <= 0}
            onClick={() => setCurrentSlideIndex((prev) => Math.max(0, prev - 1))}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-white font-medium text-xs hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            disabled={currentSlideIndex >= slides.length - 1}
            onClick={() => setCurrentSlideIndex((prev) => Math.min(slides.length - 1, prev + 1))}
            className="flex items-center gap-1 px-4 py-1.5 rounded-lg bg-blue-600 text-white font-bold text-xs hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
          >
            <span>Next Slide</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Dots Indicator */}
        <div className="hidden sm:flex items-center gap-1.5">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlideIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                currentSlideIndex === idx
                  ? "w-6 bg-blue-500"
                  : "w-2 bg-slate-700 hover:bg-slate-500"
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <span className="text-xs text-slate-500 font-mono">
          Slide {currentSlideIndex + 1} of {slides.length}
        </span>
      </footer>
    </div>
  );
};
