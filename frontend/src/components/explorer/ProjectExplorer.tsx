import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  GraduationCap,
  Layers,
  MapPin,
  MonitorPlay,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Chapter1Problem } from "./Chapter1Problem";
import { Chapter2Dataset } from "./Chapter2Dataset";
import { Chapter3Preprocessing } from "./Chapter3Preprocessing";
import { Chapter4FeatureEngineering } from "./Chapter4FeatureEngineering";
import { Chapter5Splitting } from "./Chapter5Splitting";
import { Chapter6Models } from "./Chapter6Models";
import { Chapter7ModelSelection } from "./Chapter7ModelSelection";
import { Chapter8Metrics } from "./Chapter8Metrics";
import { Chapter9Threshold } from "./Chapter9Threshold";
import { Chapter10Architecture } from "./Chapter10Architecture";
import { Chapter11FeatureImportance } from "./Chapter11FeatureImportance";
import { Chapter12Limitations } from "./Chapter12Limitations";
import { Chapter13VivaPrep } from "./Chapter13VivaPrep";
import { ChapterNav, CHAPTER_METADATA } from "./ChapterNav";
import { KnowledgeMap } from "./KnowledgeMap";
import { PresentationMode } from "./PresentationMode";

interface ProjectExplorerProps {
  onSwitchToLiveApp?: () => void;
}

export const ProjectExplorer: React.FC<ProjectExplorerProps> = ({
  onSwitchToLiveApp,
}) => {
  const [currentChapter, setCurrentChapter] = useState<number>(1);
  const [isTechnicalMode, setIsTechnicalMode] = useState<boolean>(false);
  const [showKnowledgeMap, setShowKnowledgeMap] = useState<boolean>(false);
  const [showPresentation, setShowPresentation] = useState<boolean>(false);

  // Tracking completed and visited chapters
  const [completedChapters, setCompletedChapters] = useState<Set<number>>(new Set([1]));
  const [visitedChapters, setVisitedChapters] = useState<Set<number>>(new Set([1]));

  const contentTopRef = useRef<HTMLDivElement>(null);

  const handleSelectChapter = (chapIndex: number) => {
    if (chapIndex < 1 || chapIndex > 13) return;

    // Mark current as completed when moving forward
    if (chapIndex > currentChapter) {
      setCompletedChapters((prev) => new Set(prev).add(currentChapter));
    }

    setVisitedChapters((prev) => new Set(prev).add(chapIndex));
    setCurrentChapter(chapIndex);

    // Scroll to top of content
    if (contentTopRef.current) {
      contentTopRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNextChapter = () => {
    handleSelectChapter(currentChapter + 1);
  };

  const handleRestart = () => {
    handleSelectChapter(1);
  };

  const currentMeta = CHAPTER_METADATA.find((c) => c.id === currentChapter)!;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Top Learning Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-2xs backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          {/* Breadcrumb Title */}
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-extrabold text-sm shadow-xs">
              MG
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 text-sm tracking-tight">
                  MachineGuard AI
                </span>
                <span className="text-slate-300">•</span>
                <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                  Interactive Project Explorer
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Chapter {currentChapter}: {currentMeta.title}
              </p>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowKnowledgeMap(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs"
            >
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              <span className="hidden sm:inline">Concept Map</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPresentation(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-2xs"
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>Present Mode</span>
            </button>

            <a
              href="https://machineguard-ai-chi.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-md border border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              title="Launch Main Predictive Maintenance App"
            >
              <span>Main App</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Learning Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row max-w-7xl w-full mx-auto" ref={contentTopRef}>
        {/* Navigation Sidebar */}
        <ChapterNav
          currentChapter={currentChapter}
          totalChapters={13}
          onSelectChapter={handleSelectChapter}
          isTechnicalMode={isTechnicalMode}
          onToggleTechnicalMode={() => setIsTechnicalMode(!isTechnicalMode)}
          onOpenKnowledgeMap={() => setShowKnowledgeMap(true)}
          onOpenPresentation={() => setShowPresentation(true)}
          completedChapters={completedChapters}
          visitedChapters={visitedChapters}
        />

        {/* Dynamic Chapter Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {currentChapter === 1 && (
            <Chapter1Problem
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 2 && (
            <Chapter2Dataset
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 3 && (
            <Chapter3Preprocessing
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 4 && (
            <Chapter4FeatureEngineering
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 5 && (
            <Chapter5Splitting
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 6 && (
            <Chapter6Models
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 7 && (
            <Chapter7ModelSelection
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 8 && (
            <Chapter8Metrics
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 9 && (
            <Chapter9Threshold
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 10 && (
            <Chapter10Architecture
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 11 && (
            <Chapter11FeatureImportance
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 12 && (
            <Chapter12Limitations
              isTechnicalMode={isTechnicalMode}
              onNext={handleNextChapter}
            />
          )}

          {currentChapter === 13 && (
            <Chapter13VivaPrep
              isTechnicalMode={isTechnicalMode}
              onRestart={handleRestart}
            />
          )}
        </main>
      </div>

      {/* Modal: Project Knowledge Map */}
      {showKnowledgeMap && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto">
            <KnowledgeMap
              onSelectChapter={handleSelectChapter}
              onClose={() => setShowKnowledgeMap(false)}
            />
          </div>
        </div>
      )}

      {/* Fullscreen Overlay: Presentation Mode */}
      {showPresentation && (
        <PresentationMode
          onClose={() => setShowPresentation(false)}
          onJumpToChapter={handleSelectChapter}
        />
      )}
    </div>
  );
};
