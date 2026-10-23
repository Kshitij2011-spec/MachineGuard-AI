import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  HelpCircle,
  Layers,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter7ModelSelectionProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter7ModelSelection: React.FC<Chapter7ModelSelectionProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  const [selectedCandidateIndex, setSelectedCandidateIndex] = useState<number>(3); // Default to RF (Eng)
  const [showTechnicalHyperparams, setShowTechnicalHyperparams] = useState<boolean>(false);

  const ablationList = PROJECT_FACTS.ablationStudy;
  const currentCandidate = ablationList[selectedCandidateIndex];
  const cvData = PROJECT_FACTS.crossValidation;

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 7</span>
          <span>•</span>
          <span>Empirical Model Selection</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Why Did We Select Random Forest?
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          In real engineering, we never pick an algorithm because of hype or intuition. We run controlled, reproducible experiments (ablation studies) and let empirical validation performance make the decision for us.
        </p>
      </div>

      {/* Interactive 4-Bar Ablation Comparison Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <span>Ablation Study: Validation F1-Score Comparison</span>
            </h2>
            <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              Evaluated on 1,500 Validation Records
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Click any bar below to inspect the complete metrics, confusion matrix, and plain-language interpretation:
          </p>
        </div>

        {/* The 4 Bars */}
        <div className="space-y-3 pt-2">
          {ablationList.map((item, idx) => {
            const isSelected = selectedCandidateIndex === idx;
            const barWidth = `${Math.round((item.f1 / 1.0) * 100)}%`;

            return (
              <div
                key={item.modelName}
                onClick={() => setSelectedCandidateIndex(idx)}
                className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                  isSelected
                    ? "border-blue-500 bg-blue-50/60 ring-2 ring-blue-300 shadow-xs"
                    : "border-slate-200 bg-slate-50/50 hover:bg-slate-100"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between text-xs mb-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        idx === 3
                          ? "bg-purple-600"
                          : idx === 2
                          ? "bg-teal-500"
                          : "bg-blue-400"
                      }`}
                    />
                    <span className="font-bold text-slate-900">{item.modelName}</span>
                    <span
                      className={`text-[10px] font-medium px-2 py-0.2 rounded-full border ${
                        item.engineered
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-slate-100 text-slate-600 border-slate-200"
                      }`}
                    >
                      {item.engineered ? "With Engineered Features" : "Original Features Only"}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-sm text-slate-900">
                    F1: {item.f1.toFixed(4)}
                  </span>
                </div>

                {/* Progress bar container */}
                <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      idx === 3
                        ? "bg-purple-600"
                        : idx === 2
                        ? "bg-teal-500"
                        : "bg-blue-400"
                    }`}
                    style={{ width: barWidth }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Candidate Detailed Inspection Card */}
        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Inspecting Experiment Candidate #{selectedCandidateIndex + 1}
              </span>
              <h3 className="text-base font-bold text-slate-900">
                {currentCandidate.modelName}
              </h3>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded bg-blue-100 text-blue-800 border border-blue-200">
              Partition: 1,500 Validation Records (Held-Out)
            </span>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed italic">
            “{currentCandidate.note}”
          </p>

          {/* 6 Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs">
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">F1-Score</span>
              <span className="font-extrabold text-blue-700 text-sm font-mono">
                {currentCandidate.f1.toFixed(4)}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Precision</span>
              <span className="font-bold text-slate-800 text-sm font-mono">
                {currentCandidate.precision.toFixed(4)}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Recall</span>
              <span className="font-bold text-slate-800 text-sm font-mono">
                {currentCandidate.recall.toFixed(4)}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">PR-AUC</span>
              <span className="font-bold text-teal-700 text-sm font-mono">
                {currentCandidate.prAuc?.toFixed(4)}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">ROC-AUC</span>
              <span className="font-bold text-slate-800 text-sm font-mono">
                {currentCandidate.rocAuc?.toFixed(4)}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">False Alarms</span>
              <span className="font-extrabold text-rose-600 text-sm font-mono">
                {currentCandidate.confusionMatrix.fp} FP
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5-Fold Stratified Cross-Validation Evidence */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>5-Fold Stratified Cross-Validation on the 7,000 Training Samples</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            To ensure our results weren't just a lucky coincidence of a single train/validation split, we ran 5-Fold Stratified Cross-Validation on the training data:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {/* LogReg CV Card */}
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-2">
            <span className="font-bold text-slate-900 block">
              Logistic Regression (Engineered Features)
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-blue-700 font-mono">
                {cvData.logReg.mean.toFixed(4)}
              </span>
              <span className="text-slate-500 font-mono text-xs">
                ± {cvData.logReg.std.toFixed(4)} Std Dev
              </span>
            </div>
            <div className="flex gap-1 pt-1">
              {cvData.logReg.foldScores.map((score, f) => (
                <span
                  key={f}
                  className="px-1.5 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-mono text-slate-600"
                >
                  F{f + 1}: {score.toFixed(3)}
                </span>
              ))}
            </div>
          </div>

          {/* RF CV Card */}
          <div className="p-4 bg-purple-50/60 rounded-lg border border-purple-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-purple-950 block">
                Random Forest (Engineered Features)
              </span>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.2 rounded">
                Winner
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-purple-900 font-mono">
                {cvData.randomForest.mean.toFixed(4)}
              </span>
              <span className="text-purple-700 font-mono text-xs">
                ± {cvData.randomForest.std.toFixed(4)} Std Dev
              </span>
            </div>
            <div className="flex gap-1 pt-1">
              {cvData.randomForest.foldScores.map((score, f) => (
                <span
                  key={f}
                  className="px-1.5 py-0.5 rounded bg-white border border-purple-200 text-[10px] font-mono text-purple-900 font-semibold"
                >
                  F{f + 1}: {score.toFixed(3)}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
          <strong>Key Conclusion:</strong> Random Forest achieved a mean macro-F1 of <strong>0.8946</strong> with tight variance ($\pm 0.0174$) across all 5 folds, proving superior generalization stability.
        </p>
      </div>

      {/* Expandable Technical Model Hyperparameters */}
      <div className="border border-slate-200 rounded-xl bg-slate-50/50 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowTechnicalHyperparams(!showTechnicalHyperparams)}
          className="w-full p-4 text-left flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100/70 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-blue-600" />
            <span>Technical Deep-Dive: Verified Model Hyperparameters & Scikit-Learn Pipeline</span>
          </span>
          {showTechnicalHyperparams ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {showTechnicalHyperparams && (
          <div className="p-4 pt-0 text-xs text-slate-700 space-y-3 border-t border-slate-200 bg-white font-mono">
            <div className="p-3 bg-slate-900 text-slate-100 rounded text-[11px] overflow-x-auto space-y-1">
              <p className="text-slate-400"># Model definition in backend/ml/train.py</p>
              <p>RandomForestClassifier(</p>
              <p className="pl-4">n_estimators=150,</p>
              <p className="pl-4">max_depth=12,</p>
              <p className="pl-4">class_weight="balanced",  # Counteracts 3.39% rare failure imbalance</p>
              <p className="pl-4">criterion="gini",</p>
              <p className="pl-4">random_state=42,</p>
              <p className="pl-4">n_jobs=-1</p>
              <p>)</p>
            </div>
            <p className="font-sans text-xs text-slate-600">
              Setting <code className="text-blue-700">class_weight="balanced"</code> automatically adjusts tree split weights inversely proportional to class frequencies, preventing the ensemble from blindly favoring the 96.6% majority class.
            </p>
          </div>
        )}
      </div>

      {/* What You Should Understand Summary Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 space-y-3 text-blue-950">
        <div className="flex items-center gap-2 font-bold text-sm text-blue-900">
          <Lightbulb className="w-4 h-4 text-blue-600" />
          <span>What You Should Understand Before Moving Forward</span>
        </div>
        <ul className="text-xs space-y-1.5 list-disc list-inside text-blue-900/90 leading-relaxed">
          <li>Random Forest won on every single metric: F1 of 0.8155 vs 0.2867 for Logistic Regression on validation data.</li>
          <li>Adding engineered features boosted Random Forest validation F1 from 0.6250 to 0.8155 (+19.05%).</li>
          <li>5-Fold Stratified Cross-Validation on training data confirmed RF stability: mean macro-F1 of 0.8946.</li>
          <li>The final model uses 150 bagged decision trees with balanced bootstrap weights.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 8: Evaluation Metrics Explorer</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
