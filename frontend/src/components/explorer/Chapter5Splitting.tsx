import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Database,
  FileCode,
  HardDrive,
  HelpCircle,
  Layers,
  Lightbulb,
  Lock,
  Scale,
  ShieldCheck,
  Split,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter5SplittingProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter5Splitting: React.FC<Chapter5SplittingProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  const [activePartition, setActivePartition] = useState<"train" | "val" | "test">("train");
  const [showStratifiedCompare, setShowStratifiedCompare] = useState<boolean>(false);

  const partitionDetails = {
    train: {
      name: "1. Training Partition",
      records: 7000,
      pct: 70,
      failures: 237,
      nominal: 6763,
      failurePct: "3.39%",
      role: "Model Parameter Learning & Feature Fitting",
      description:
        "This is the large practice question bank where algorithms learn patterns. Decision trees find optimal split thresholds and Logistic Regression optimizes weights strictly on this partition.",
      rules: [
        "StandardScaler and OneHotEncoder are fitted ONLY on this partition.",
        "5-Fold Cross-Validation is run strictly within this partition.",
        "Algorithms are allowed to iterate, backpropagate, and tune tree branches here.",
      ],
      analogy: "Studying textbook chapters and homework problems with full answer explanations.",
      color: "border-blue-500 bg-blue-50/70 text-blue-900",
      barColor: "bg-blue-600",
    },
    val: {
      name: "2. Validation Partition",
      records: 1500,
      pct: 15,
      failures: 51,
      nominal: 1449,
      failurePct: "3.40%",
      role: "Model Selection & Threshold Tuning",
      description:
        "Held-out data used to compare different candidate algorithms (Logistic Regression vs Random Forest) and optimize the classification decision threshold (from 0.50 to 0.56).",
      rules: [
        "The models never directly fit their internal weights on this data.",
        "Used for the empirical Ablation Study (evaluating engineered feature impact).",
        "Used to tune the optimal decision cutoff (0.56) that maximized F1-score.",
      ],
      analogy: "A mock practice exam taken under timed conditions to choose your best test strategy.",
      color: "border-teal-500 bg-teal-50/70 text-teal-900",
      barColor: "bg-teal-600",
    },
    test: {
      name: "3. Test Partition",
      records: 1500,
      pct: 15,
      failures: 51,
      nominal: 1449,
      failurePct: "3.40%",
      role: "Final Unbiased Generalization Evaluation",
      description:
        "The golden vault of completely unseen data. Evaluated strictly once at the very end of the project to measure how the chosen system will perform on future unseen machines.",
      rules: [
        "Strictly locked during training and model selection.",
        "NEVER used to tweak thresholds, hyperparameters, or features.",
        "Produced the official reported test results: 98.80% Accuracy, 0.8235 Precision, 0.8235 Recall, and 0.8235 F1-score.",
      ],
      analogy: "The final proctored university board exam. Sealed until graduation day, zero retakes.",
      color: "border-purple-500 bg-purple-50/70 text-purple-900",
      barColor: "bg-purple-600",
    },
  };

  const currentPart = partitionDetails[activePartition];

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 5</span>
          <span>•</span>
          <span>Scientific Rigor & Evaluation Integrity</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          How Training, Validation, and Testing Work
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          <strong className="text-slate-900 font-semibold">
            “Training is like studying practice questions. Testing is like answering a separate examination without seeing the answer key beforehand.”
          </strong>{" "}
          To measure whether a machine-learning model has genuinely learned or merely memorized its training records, we must strictly isolate the data into three separate partitions.
        </p>
      </div>

      {/* Interactive 70/15/15 Splitter Visualizer */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Split className="w-4 h-4 text-blue-600" />
            <span>Interactive Dataset Splitter: 10,000 Total Machine Records</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Click any partition in the proportional bar or tab buttons below to explore its distinct role, failure counts, and strict isolation rules:
          </p>
        </div>

        {/* Proportional Clickable Partition Bar */}
        <div className="space-y-2">
          <div className="h-10 w-full bg-slate-100 rounded-lg overflow-hidden flex border border-slate-300 shadow-inner p-1 gap-1">
            <button
              type="button"
              onClick={() => setActivePartition("train")}
              className={`h-full rounded transition-all flex items-center justify-center text-white text-xs font-bold ${
                activePartition === "train"
                  ? "bg-blue-600 ring-2 ring-blue-700 shadow-xs"
                  : "bg-blue-500/80 hover:bg-blue-600"
              }`}
              style={{ width: "70%" }}
            >
              Training: 70% (7,000 records)
            </button>

            <button
              type="button"
              onClick={() => setActivePartition("val")}
              className={`h-full rounded transition-all flex items-center justify-center text-white text-xs font-bold ${
                activePartition === "val"
                  ? "bg-teal-600 ring-2 ring-teal-700 shadow-xs"
                  : "bg-teal-500/80 hover:bg-teal-600"
              }`}
              style={{ width: "15%" }}
            >
              Val: 15% (1,500)
            </button>

            <button
              type="button"
              onClick={() => setActivePartition("test")}
              className={`h-full rounded transition-all flex items-center justify-center text-white text-xs font-bold ${
                activePartition === "test"
                  ? "bg-purple-600 ring-2 ring-purple-700 shadow-xs"
                  : "bg-purple-500/80 hover:bg-purple-600"
              }`}
              style={{ width: "15%" }}
            >
              Test: 15% (1,500)
            </button>
          </div>

          {/* Quick Select Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActivePartition("train")}
              className={`p-2.5 rounded-lg border text-xs font-bold text-center transition-all ${
                activePartition === "train"
                  ? "border-blue-600 bg-blue-50 text-blue-900 ring-1 ring-blue-500"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              1. Training Set (70%)
            </button>
            <button
              type="button"
              onClick={() => setActivePartition("val")}
              className={`p-2.5 rounded-lg border text-xs font-bold text-center transition-all ${
                activePartition === "val"
                  ? "border-teal-600 bg-teal-50 text-teal-900 ring-1 ring-teal-500"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              2. Validation Set (15%)
            </button>
            <button
              type="button"
              onClick={() => setActivePartition("test")}
              className={`p-2.5 rounded-lg border text-xs font-bold text-center transition-all ${
                activePartition === "test"
                  ? "border-purple-600 bg-purple-50 text-purple-900 ring-1 ring-purple-500"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              3. Held-Out Test Set (15%)
            </button>
          </div>
        </div>

        {/* Active Partition Detail Card */}
        <div className={`p-5 rounded-lg border space-y-4 ${currentPart.color}`}>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
            <div>
              <h3 className="text-base font-bold">{currentPart.name}</h3>
              <p className="text-xs opacity-90 mt-0.5">{currentPart.role}</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold bg-white/80 px-2.5 py-1 rounded border border-slate-200">
              <span>{currentPart.records} total</span>
              <span>•</span>
              <span className="text-rose-600">{currentPart.failures} failures ({currentPart.failurePct})</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed">
            {currentPart.description}
          </p>

          <div className="bg-white/90 p-3 rounded-lg border border-slate-200 text-xs space-y-1.5">
            <span className="font-bold uppercase text-[10px] tracking-wide text-slate-500 block">
              Memorization Analogy:
            </span>
            <p className="italic text-slate-800">“{currentPart.analogy}”</p>
          </div>

          <div className="space-y-1.5 text-xs">
            <span className="font-bold uppercase text-[10px] tracking-wide text-slate-500 block">
              Strict Architectural Rules Enforced in Code:
            </span>
            <ul className="space-y-1 list-disc list-inside">
              {currentPart.rules.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* What is Stratified Splitting? */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">
              Why Stratified Splitting Was Essential
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setShowStratifiedCompare(!showStratifiedCompare)}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800"
          >
            {showStratifiedCompare ? "Hide Comparison" : "Compare vs Random Split"}
          </button>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Because failures only make up <strong>3.39%</strong> of the dataset, an unstratified random shuffle could accidentally place 300 failures in the training set and only 10 in the test set! A test set with only 10 failures would produce erratic, untrustworthy evaluation metrics.
        </p>

        {showStratifiedCompare && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-lg space-y-1.5 text-rose-950">
              <span className="font-bold flex items-center gap-1.5 text-rose-800">
                <AlertTriangle className="w-4 h-4 text-rose-600" /> Flawed Random Splitting
              </span>
              <p className="text-[11px] leading-relaxed">
                Random draw might allocate 270 failures to train (3.8%), 45 to val (3.0%), and only 24 to test (1.6%). The test set is no longer representative of the underlying problem distribution.
              </p>
            </div>

            <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg space-y-1.5 text-emerald-950">
              <span className="font-bold flex items-center gap-1.5 text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Verified Stratified Splitting (Our Code)
              </span>
              <p className="text-[11px] leading-relaxed">
                By setting <code className="font-mono font-bold">stratify=y</code> in scikit-learn, both train (3.39%), validation (3.40%), and test (3.40%) maintain the exact same ground-truth failure ratio.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Model Artifact Serialization & Loading */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <HardDrive className="w-4 h-4 text-blue-600" />
          <span>How the Model is Saved & Loaded in Production</span>
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Once the Random Forest pipeline completes training on the 7,000 records, it is serialized into a standalone binary file:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5 font-mono">
            <span className="text-[10px] font-sans font-bold text-slate-500 uppercase block">
              1. Serialization (train.py)
            </span>
            <div className="p-2 bg-slate-900 text-slate-100 rounded text-[11px] overflow-x-auto">
              <code>joblib.dump(pipeline, "artifacts/model.joblib")</code>
            </div>
            <p className="text-[11px] font-sans text-slate-600">
              Freezes the fitted Decision Trees, StandardScaler coefficients ($\mu, \sigma$), and OneHotEncoder categories into a ~2.4 MB artifact.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5 font-mono">
            <span className="text-[10px] font-sans font-bold text-slate-500 uppercase block">
              2. Production Loading (model_service.py)
            </span>
            <div className="p-2 bg-slate-900 text-slate-100 rounded text-[11px] overflow-x-auto">
              <code>pipeline = joblib.load(MODEL_PATH)</code>
            </div>
            <p className="text-[11px] font-sans text-slate-600">
              FastAPI loads the pipeline into memory once at application startup. Live inference requests run in under 5 milliseconds without retraining.
            </p>
          </div>
        </div>
      </div>

      {/* What You Should Understand Summary Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 space-y-3 text-blue-950">
        <div className="flex items-center gap-2 font-bold text-sm text-blue-900">
          <Lightbulb className="w-4 h-4 text-blue-600" />
          <span>What You Should Understand Before Moving Forward</span>
        </div>
        <ul className="text-xs space-y-1.5 list-disc list-inside text-blue-900/90 leading-relaxed">
          <li>The 10,000 records are split into 70% Train (7,000), 15% Validation (1,500), and 15% Test (1,500).</li>
          <li>Training fits the trees and scalers; Validation chooses the best model and tunes the 0.56 threshold; Test is sealed for the final evaluation.</li>
          <li>Stratified splitting guarantees that the 3.39% rare failure rate is strictly preserved across all three partitions.</li>
          <li>The test set was NEVER touched during model training or threshold tuning to ensure honest evaluation.</li>
          <li>The final trained pipeline is saved to <code className="font-mono">model.joblib</code> and served via FastAPI in memory.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 6: Understanding Models Visually</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
