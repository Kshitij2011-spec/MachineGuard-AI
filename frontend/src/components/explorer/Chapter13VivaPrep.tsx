import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  Filter,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  ListRestart,
  RefreshCw,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Tag,
  ThumbsDown,
  ThumbsUp,
  XCircle,
} from "lucide-react";
import { VIVA_QUESTIONS, VivaQuestion } from "../../data/vivaQuestions";

interface Chapter13VivaPrepProps {
  isTechnicalMode: boolean;
  onRestart: () => void;
}

export const Chapter13VivaPrep: React.FC<Chapter13VivaPrepProps> = ({
  isTechnicalMode,
  onRestart,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [revealedAnswers, setRevealedAnswers] = useState<Set<number>>(new Set());
  const [showTechnicalFor, setShowTechnicalFor] = useState<Set<number>>(new Set());
  const [understoodIds, setUnderstoodIds] = useState<Set<number>>(new Set());
  const [revisitIds, setRevisitIds] = useState<Set<number>>(new Set());

  // Search & Random practice mode state
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [isRandomMode, setIsRandomMode] = useState<boolean>(false);
  const [randomQuestionIndex, setRandomQuestionIndex] = useState<number>(0);
  const [activeFilterStatus, setActiveFilterStatus] = useState<"all" | "revisit" | "understood">("all");

  const categories = [
    "All",
    "Problem & Overview",
    "Dataset & Leakage",
    "Feature Engineering",
    "Splitting & Validation",
    "Algorithms & Models",
    "Metrics & Thresholds",
    "Architecture & Limitations",
  ];

  // Filtered questions
  const filteredQuestions = useMemo(() => {
    return VIVA_QUESTIONS.filter((q) => {
      const matchesCategory = selectedCategory === "All" || q.category === selectedCategory;
      const matchesSearch =
        searchTerm === "" ||
        q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        q.simpleAnswer.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        activeFilterStatus === "all" ||
        (activeFilterStatus === "understood" && understoodIds.has(q.id)) ||
        (activeFilterStatus === "revisit" && revisitIds.has(q.id));

      return matchesCategory && matchesSearch && matchesStatus;
    });
  }, [selectedCategory, searchTerm, activeFilterStatus, understoodIds, revisitIds]);

  const toggleReveal = (id: number) => {
    setRevealedAnswers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleTechnical = (id: number) => {
    setShowTechnicalFor((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const markUnderstood = (id: number) => {
    setUnderstoodIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setRevisitIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const markRevisit = (id: number) => {
    setRevisitIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setUnderstoodIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const nextRandomQuestion = () => {
    const nextIdx = Math.floor(Math.random() * VIVA_QUESTIONS.length);
    setRandomQuestionIndex(nextIdx);
    setRevealedAnswers(new Set());
  };

  const totalQuestions = VIVA_QUESTIONS.length;
  const understoodCount = understoodIds.size;
  const revisitCount = revisitIds.size;

  const currentRandomQ = VIVA_QUESTIONS[randomQuestionIndex];

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Final Chapter</span>
          <span>•</span>
          <span>Examination & Project Defense</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Viva Preparation & Project Defence Lab
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          Master the exact technical questions college professors and examiners will ask during your final project evaluation. Practice in random flashcard mode or review questions topic-by-topic.
        </p>
      </div>

      {/* Progress & Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">
            Total Bank
          </span>
          <span className="text-xl font-extrabold text-slate-900 font-mono">
            {totalQuestions} Questions
          </span>
        </div>

        <div className="bg-white p-3 rounded-xl border border-emerald-200 bg-emerald-50/30 shadow-2xs">
          <span className="text-[10px] text-emerald-600 font-bold uppercase block">
            Mastered
          </span>
          <span className="text-xl font-extrabold text-emerald-700 font-mono">
            {understoodCount}
          </span>
        </div>

        <div className="bg-white p-3 rounded-xl border border-amber-200 bg-amber-50/30 shadow-2xs">
          <span className="text-[10px] text-amber-600 font-bold uppercase block">
            Marked for Revisit
          </span>
          <span className="text-xl font-extrabold text-amber-700 font-mono">
            {revisitCount}
          </span>
        </div>

        <div className="bg-white p-3 rounded-xl border border-blue-200 shadow-2xs flex items-center justify-center">
          <button
            type="button"
            onClick={() => setIsRandomMode(!isRandomMode)}
            className={`w-full py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition-colors ${
              isRandomMode
                ? "bg-purple-600 text-white"
                : "bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200"
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>{isRandomMode ? "Exit Random Mode" : "Random Quiz Mode"}</span>
          </button>
        </div>
      </div>

      {/* Random Flashcard Practice Mode */}
      {isRandomMode ? (
        <div className="bg-white rounded-xl border-2 border-purple-300 p-6 shadow-md space-y-5 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-700 font-bold text-xs flex items-center justify-center">
                #{currentRandomQ.id}
              </span>
              <span className="text-xs font-bold text-purple-900">
                Random Flashcard Practice
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {currentRandomQ.category}
              </span>
            </div>

            <button
              type="button"
              onClick={nextRandomQuestion}
              className="flex items-center gap-1 px-3 py-1 bg-purple-600 text-white font-semibold text-xs rounded-md hover:bg-purple-700 shadow-2xs"
            >
              <span>Next Random Question</span>
              <Shuffle className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Examiner Asks:
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
              {currentRandomQ.question}
            </h3>
          </div>

          {/* Reveal Button */}
          {!revealedAnswers.has(currentRandomQ.id) ? (
            <div className="py-4 text-center">
              <button
                type="button"
                onClick={() => toggleReveal(currentRandomQ.id)}
                className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 shadow-xs"
              >
                Reveal Model Answer & Examiner Notes
              </button>
            </div>
          ) : (
            <div className="space-y-4 pt-2 border-t border-slate-100 animate-fade-in">
              <div className="p-4 rounded-lg bg-blue-50/70 border border-blue-200 space-y-1.5 text-xs text-blue-950">
                <span className="font-bold text-[11px] text-blue-800 uppercase tracking-wide block">
                  Simple Plain-Language Answer (Speak this out loud first):
                </span>
                <p className="leading-relaxed">{currentRandomQ.simpleAnswer}</p>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-800">
                <span className="font-bold text-[11px] text-slate-600 uppercase tracking-wide block">
                  Technical Explanation (If the examiner presses for formulas or scikit-learn specifics):
                </span>
                <p className="leading-relaxed font-mono text-[11px]">{currentRandomQ.technicalAnswer}</p>
              </div>

              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-0.5">
                <span className="font-bold block text-[10px] text-amber-800 uppercase">
                  Examiner Follow-Up Trap:
                </span>
                <p>{currentRandomQ.examinerFollowUp}</p>
              </div>

              {/* Self-Rating Buttons */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-semibold text-slate-600">How did you do?</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => markRevisit(currentRandomQ.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-md border border-amber-300 bg-amber-50 text-amber-800 font-semibold text-xs hover:bg-amber-100"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Need to Revisit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      markUnderstood(currentRandomQ.id);
                      nextRandomQuestion();
                    }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-md bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Understood & Next</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : null}

      {/* Filter and Browse Full Question Bank */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-blue-600" />
              <span>Full Question Bank ({filteredQuestions.length} Questions)</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Browse questions by category, mark your progress, or generate a customized revision sheet:
            </p>
          </div>

          {/* Search & Filter status */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1 text-xs rounded-md border border-slate-300 focus:outline-hidden focus:ring-1 focus:ring-blue-500 w-40 sm:w-52"
              />
            </div>

            <select
              value={activeFilterStatus}
              onChange={(e) => setActiveFilterStatus(e.target.value as any)}
              className="text-xs rounded-md border border-slate-300 px-2.5 py-1 text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All States</option>
              <option value="revisit">Needs Revisit ({revisitCount})</option>
              <option value="understood">Understood ({understoodCount})</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-2xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* The Questions Accordion List */}
        <div className="space-y-3">
          {filteredQuestions.map((q) => {
            const isRevealed = revealedAnswers.has(q.id);
            const isTechOpen = showTechnicalFor.has(q.id);
            const isUnderstood = understoodIds.has(q.id);
            const isRevisit = revisitIds.has(q.id);

            return (
              <div
                key={q.id}
                className={`rounded-lg border transition-all text-xs overflow-hidden ${
                  isUnderstood
                    ? "border-emerald-200 bg-emerald-50/20"
                    : isRevisit
                    ? "border-amber-300 bg-amber-50/30"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                {/* Question Header */}
                <div
                  onClick={() => toggleReveal(q.id)}
                  className="p-3.5 cursor-pointer flex items-start justify-between gap-3 select-none"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                      {q.id}
                    </span>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                        {q.category}
                      </span>
                      <h4 className="font-bold text-slate-900 text-sm mt-0.5">{q.question}</h4>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {isUnderstood && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                        Understood ✓
                      </span>
                    )}
                    {isRevisit && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                        Revisit ⚠️
                      </span>
                    )}
                    {isRevealed ? (
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                </div>

                {/* Collapsible Answer Body */}
                {isRevealed && (
                  <div className="p-4 pt-0 space-y-3 border-t border-slate-100 bg-slate-50/40">
                    {/* Simple Answer */}
                    <div className="p-3 bg-white rounded border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider block">
                        Plain-Language Intuition (Speak this first):
                      </span>
                      <p className="text-slate-800 leading-relaxed text-xs">{q.simpleAnswer}</p>
                    </div>

                    {/* Technical Answer Toggle */}
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleTechnical(q.id)}
                        className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
                      >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>
                          {isTechOpen ? "Hide Technical Formulation" : "Show Deep Technical Formulation"}
                        </span>
                      </button>

                      {isTechOpen && (
                        <div className="mt-1.5 p-3 bg-slate-900 text-slate-100 rounded font-mono text-[11px] leading-relaxed">
                          {q.technicalAnswer}
                        </div>
                      )}
                    </div>

                    {/* Examiner Follow-up */}
                    <div className="p-2.5 rounded bg-amber-50 border border-amber-200 text-[11px] text-amber-950">
                      <strong>Examiner Follow-up:</strong> {q.examinerFollowUp}
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => markRevisit(q.id)}
                        className={`px-3 py-1 rounded text-xs font-semibold border transition-colors ${
                          isRevisit
                            ? "bg-amber-100 border-amber-300 text-amber-900"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        ⚠️ Mark to Revisit
                      </button>
                      <button
                        type="button"
                        onClick={() => markUnderstood(q.id)}
                        className={`px-3 py-1 rounded text-xs font-semibold border transition-colors ${
                          isUnderstood
                            ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        ✓ Mark as Mastered
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Personalized Revision Summary List */}
      {revisitCount > 0 && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-6 shadow-xs space-y-4 text-amber-950">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-amber-700" />
              <h3 className="text-base font-bold text-amber-950">
                Your Personalized Revision Sheet ({revisitCount} Questions to Review Before Viva)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setActiveFilterStatus("revisit");
                setIsRandomMode(false);
              }}
              className="text-xs font-semibold px-3 py-1 rounded bg-amber-200 text-amber-900 hover:bg-amber-300"
            >
              Focus on These
            </button>
          </div>

          <ul className="text-xs space-y-2 divide-y divide-amber-200/60">
            {VIVA_QUESTIONS.filter((q) => revisitIds.has(q.id)).map((q) => (
              <li key={q.id} className="pt-2 flex items-start gap-2">
                <span className="font-bold text-amber-800 shrink-0">#{q.id}</span>
                <div>
                  <span className="font-bold text-amber-950 block">{q.question}</span>
                  <p className="text-[11px] text-amber-900 mt-0.5">{q.simpleAnswer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Graduation Card */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4 text-emerald-950">
        <div className="flex items-center gap-2 font-bold text-base text-emerald-900">
          <Sparkles className="w-5 h-5 text-emerald-600" />
          <span>You Have Completed the Complete MachineGuard AI Learning Map!</span>
        </div>
        <p className="text-xs text-emerald-900 leading-relaxed">
          You now understand the entire system: from the 10,000-record AI4I 2020 dataset, target leakage prevention, thermodynamics feature engineering, 70/15/15 stratified splitting, Random Forest ensemble mechanics, threshold optimization to 0.56, test metrics (98.8% accuracy, 0.8235 F1), FastAPI architecture, and honest industrial limitations.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onRestart}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 shadow-2xs"
          >
            <ListRestart className="w-4 h-4" />
            <span>Return to Complete Learning Map</span>
          </button>
        </div>
      </div>
    </div>
  );
};
