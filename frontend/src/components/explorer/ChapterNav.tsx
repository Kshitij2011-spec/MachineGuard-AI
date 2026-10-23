import React from "react";
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  GraduationCap,
  Layers,
  MapPin,
  MonitorPlay,
  RotateCcw,
  Sparkles,
  Sliders,
  Settings,
  HelpCircle,
  Cpu,
  BarChart3,
  Split,
  Binary,
  Target,
  AlertTriangle,
} from "lucide-react";

export interface ChapterNavProps {
  currentChapter: number;
  totalChapters: number;
  onSelectChapter: (chapterIndex: number) => void;
  isTechnicalMode: boolean;
  onToggleTechnicalMode: () => void;
  onOpenKnowledgeMap: () => void;
  onOpenPresentation: () => void;
  completedChapters: Set<number>;
  visitedChapters: Set<number>;
}

export const CHAPTER_METADATA = [
  { id: 1, title: "Why Does This Project Exist?", subtitle: "Problem & Maintenance Types", icon: HelpCircle },
  { id: 2, title: "Exploring the Dataset", subtitle: "10,000 Records & Severe Imbalance", icon: Layers },
  { id: 3, title: "Data Preprocessing & Leakage", subtitle: "Cheat-Sheet Analogy & Feature Isolation", icon: AlertTriangle },
  { id: 4, title: "Feature Engineering Lab", subtitle: "Delta T, Power kW & Wear-Load", icon: Flame },
  { id: 5, title: "How Training & Testing Work", subtitle: "70/15/15 Stratified Split", icon: Split },
  { id: 6, title: "Understanding Models Visually", subtitle: "Logistic Regression, Trees & Forests", icon: Binary },
  { id: 7, title: "Why We Picked Random Forest", subtitle: "Ablation Study & 5-Fold Cross-Val", icon: BarChart3 },
  { id: 8, title: "Evaluation Metrics Explorer", subtitle: "Accuracy Paradox & Confusion Matrix", icon: Target },
  { id: 9, title: "The Threshold Lab", subtitle: "Balancing False Alarms vs Missed Failures", icon: Sliders },
  { id: 10, title: "End-to-End Architecture", subtitle: "From User Input to FastAPI Inference", icon: Cpu },
  { id: 11, title: "Feature Importance Explorer", subtitle: "40.4% Driven by Engineered Features", icon: Settings },
  { id: 12, title: "Honest Industrial Limitations", subtitle: "Synthetic Benchmark & Human Oversight", icon: Sparkles },
  { id: 13, title: "Viva Prep & Project Defence", subtitle: "26 Curated Questions & Answers", icon: GraduationCap },
];

export const ChapterNav: React.FC<ChapterNavProps> = ({
  currentChapter,
  totalChapters,
  onSelectChapter,
  isTechnicalMode,
  onToggleTechnicalMode,
  onOpenKnowledgeMap,
  onOpenPresentation,
  completedChapters,
}) => {
  const progressPct = Math.round(((currentChapter) / totalChapters) * 100);

  return (
    <aside className="w-full lg:w-80 shrink-0 bg-white border-r border-slate-200 flex flex-col h-auto lg:h-[calc(100vh-65px)] lg:sticky lg:top-[65px] overflow-hidden">
      {/* Header controls */}
      <div className="p-4 border-b border-slate-200 bg-slate-50/70 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold tracking-wider uppercase text-slate-700">
              Learning Journey
            </span>
          </div>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
            {currentChapter} of {totalChapters}
          </span>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Overall Progress</span>
            <span className="font-semibold text-slate-700">{progressPct}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300 rounded-full"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Quick Tools Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={onOpenKnowledgeMap}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors shadow-xs"
          >
            <MapPin className="w-3.5 h-3.5 text-teal-600" />
            <span>Concept Map</span>
          </button>
          <button
            type="button"
            onClick={onOpenPresentation}
            className="flex items-center justify-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors shadow-xs"
          >
            <MonitorPlay className="w-3.5 h-3.5 text-blue-600" />
            <span>Present Mode</span>
          </button>
        </div>

        {/* Technical Mode Toggle */}
        <div className="flex items-center justify-between pt-1">
          <span className="text-xs font-medium text-slate-600">
            {isTechnicalMode ? "Technical Mode Active" : "Beginner Intuition Mode"}
          </span>
          <button
            type="button"
            onClick={onToggleTechnicalMode}
            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-hidden ${
              isTechnicalMode ? "bg-blue-600" : "bg-slate-300"
            }`}
            aria-label="Toggle Technical Explanation Mode"
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                isTechnicalMode ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Chapters list */}
      <nav className="flex-1 overflow-y-auto p-2 space-y-1 divide-y divide-slate-100">
        {CHAPTER_METADATA.map((chap) => {
          const Icon = chap.icon;
          const isActive = chap.id === currentChapter;
          const isDone = completedChapters.has(chap.id);

          return (
            <button
              key={chap.id}
              type="button"
              onClick={() => onSelectChapter(chap.id)}
              className={`w-full text-left p-2.5 rounded-lg transition-all flex items-start gap-3 group ${
                isActive
                  ? "bg-blue-50 text-blue-900 ring-1 ring-blue-200 shadow-xs"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold ${
                  isActive
                    ? "bg-blue-600 text-white shadow-xs"
                    : isDone
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                }`}
              >
                {isDone && !isActive ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  chap.id
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`text-xs font-semibold truncate ${
                      isActive ? "text-blue-900" : "text-slate-800"
                    }`}
                  >
                    {chap.title}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">
                  {chap.subtitle}
                </p>
              </div>

              {isActive && (
                <div className="w-1.5 h-4 bg-blue-600 rounded-full self-center shrink-0" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Navigation Next/Prev */}
      <div className="p-3 border-t border-slate-200 bg-white flex items-center justify-between gap-2">
        <button
          type="button"
          disabled={currentChapter <= 1}
          onClick={() => onSelectChapter(currentChapter - 1)}
          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          disabled={currentChapter >= totalChapters}
          onClick={() => onSelectChapter(currentChapter + 1)}
          className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 text-xs font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
