import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Lock,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Tag,
  Trash2,
  XCircle,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter3PreprocessingProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

type ColumnCategory = "input" | "target" | "excluded_id" | "excluded_leakage";

export const Chapter3Preprocessing: React.FC<Chapter3PreprocessingProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  // User classification state
  const [userSelections, setUserSelections] = useState<Record<string, ColumnCategory>>({});
  const [showTechnicalDetails, setShowTechnicalDetails] = useState<boolean>(false);
  const [cheatSheetRevealed, setCheatSheetRevealed] = useState<boolean>(false);

  const columns = PROJECT_FACTS.columnsClassification;

  const handleSelectCategory = (colName: string, category: ColumnCategory) => {
    setUserSelections((prev) => ({
      ...prev,
      [colName]: category,
    }));
  };

  const handleAutoClassify = () => {
    const solved: Record<string, ColumnCategory> = {};
    columns.forEach((col) => {
      solved[col.name] = col.status as ColumnCategory;
    });
    setUserSelections(solved);
  };

  const getCorrectCount = () => {
    return columns.filter((col) => userSelections[col.name] === col.status).length;
  };

  const totalColumns = columns.length;
  const correctCount = getCorrectCount();
  const allSolved = correctCount === totalColumns;

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 3</span>
          <span>•</span>
          <span>Scientific Integrity & Data Hygiene</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Preparing the Data & Preventing Target Leakage
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          Before training an algorithm, we must prepare the data so the model receives honest, useful signals rather than misleading shortcuts. Feeding the wrong columns is like giving a student the answer key during an exam.
        </p>
      </div>

      {/* The Student Cheat-Sheet Analogy */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-blue-600" />
          <h2 className="text-base font-bold text-slate-900">
            The Student Exam Analogy: Understanding Data Leakage
          </h2>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed">
          Suppose a student is taking a final physics exam. If the teacher accidentally leaves the answer key printed on the back of the test paper, the student might score 100%. But did the student actually learn physics? No! The moment they step into a real job without that answer key, they will fail completely.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
          <div className="p-4 rounded-lg bg-rose-50 border border-rose-200 space-y-2 text-xs">
            <span className="font-bold text-rose-900 flex items-center gap-1.5 uppercase text-[11px]">
              <XCircle className="w-4 h-4 text-rose-600" /> Catastrophic Data Leakage
            </span>
            <p className="text-rose-800 leading-relaxed">
              In our dataset, columns like <code className="font-mono bg-white px-1 py-0.5 rounded text-rose-900">TWF</code>, <code className="font-mono bg-white px-1 py-0.5 rounded text-rose-900">HDF</code>, and <code className="font-mono bg-white px-1 py-0.5 rounded text-rose-900">PWF</code> are symptom flags recorded <em>after</em> a failure happened. Passing them into training is giving the model the answer key!
            </p>
          </div>

          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 space-y-2 text-xs">
            <span className="font-bold text-emerald-900 flex items-center gap-1.5 uppercase text-[11px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Honest Predictive Learning
            </span>
            <p className="text-emerald-800 leading-relaxed">
              We strictly strip away all post-failure symptom flags and serial identifiers. The model is forced to learn real underlying patterns from <strong>temperatures, rotational speeds, torque, and cutting wear</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Column Classification Game */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Interactive Challenge: Classify All 14 Dataset Columns</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Click the correct category for each column below based on the actual MachineGuard AI pipeline.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-md border border-slate-200">
              {correctCount} / {totalColumns} Correct
            </span>
            <button
              type="button"
              onClick={handleAutoClassify}
              className="text-xs font-semibold px-3 py-1 rounded-md border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 transition-colors"
            >
              Solve All
            </button>
          </div>
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] p-2.5 rounded-lg bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="font-semibold text-slate-800">Input Feature</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="font-semibold text-slate-800">Target Label</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-slate-400" />
            <span className="font-semibold text-slate-800">Excluded Identifier</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span className="font-semibold text-slate-800">Excluded Leakage</span>
          </div>
        </div>

        {/* Columns Interactive List */}
        <div className="space-y-2">
          {columns.map((col) => {
            const currentChoice = userSelections[col.name];
            const isCorrect = currentChoice === col.status;
            const hasChosen = currentChoice !== undefined;

            return (
              <div
                key={col.name}
                className={`p-3 rounded-lg border transition-all text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  hasChosen
                    ? isCorrect
                      ? "border-emerald-200 bg-emerald-50/40"
                      : "border-rose-200 bg-rose-50/40"
                    : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
                }`}
              >
                <div className="space-y-0.5 max-w-md">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900">{col.name}</span>
                    {hasChosen && (
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                          isCorrect
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {isCorrect ? "✓ Verified" : "✗ Incorrect Category"}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500">{col.desc}</p>
                </div>

                {/* Selection Buttons */}
                <div className="flex flex-wrap items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(col.name, "input")}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                      currentChoice === "input"
                        ? "bg-blue-600 text-white shadow-2xs"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Input
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(col.name, "target")}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                      currentChoice === "target"
                        ? "bg-emerald-600 text-white shadow-2xs"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Target
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(col.name, "excluded_id")}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                      currentChoice === "excluded_id"
                        ? "bg-slate-700 text-white shadow-2xs"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectCategory(col.name, "excluded_leakage")}
                    className={`px-2 py-1 rounded text-[11px] font-semibold transition-colors ${
                      currentChoice === "excluded_leakage"
                        ? "bg-rose-600 text-white shadow-2xs"
                        : "bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    Leakage
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {allSolved && (
          <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <strong className="block font-bold">Outstanding! All 14 columns correctly partitioned!</strong>
              You now have the exact architectural isolation enforced in our scikit-learn pipeline: 6 input predictors, 1 ground-truth target, and 7 strictly excluded columns.
            </div>
          </div>
        )}
      </div>

      {/* Verified Transformations: Encoding & Scaling */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          The Two Preprocessing Transformations in Our Code
        </h2>
        <p className="text-xs text-slate-600">
          We do not claim arbitrary missing-value imputation or outlier capping. Here is exactly what our pipeline does:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
              1. Categorical Encoding (Type)
            </span>
            <p className="text-slate-700 leading-relaxed">
              The product tier column <code className="font-mono bg-white px-1 py-0.5 rounded text-blue-700">Type</code> contains text letters: <code className="font-mono">L</code>, <code className="font-mono">M</code>, <code className="font-mono">H</code>.
            </p>
            <p className="text-slate-700 leading-relaxed">
              We use <code className="font-mono text-blue-700 font-semibold">OneHotEncoder(categories=[["L","M","H"]], drop="first")</code>. Dropping the first tier ('L') prevents multicollinearity (dummy variable trap), producing exactly two numeric binary columns: <code className="font-mono">Type_M</code> (0 or 1) and <code className="font-mono">Type_H</code> (0 or 1).
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
            <span className="font-bold text-slate-900 block text-xs uppercase tracking-wide">
              2. Feature Standardization (Z-Score)
            </span>
            <p className="text-slate-700 leading-relaxed">
              Rotational speed is around 1,500 rpm while torque is around 40 Nm. If raw numbers are unscaled, gradient algorithms like Logistic Regression would be completely dominated by large numbers.
            </p>
            <p className="text-slate-700 leading-relaxed">
              We apply <code className="font-mono text-blue-700 font-semibold">StandardScaler()</code>: z = (x - μ) / σ. <strong>Crucial rule:</strong> The scaler is fitted <em>strictly</em> on the 70% training split and merely applied to validation and test data to avoid distribution leakage!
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
          <li>Data leakage occurs when target information or post-failure symptoms contaminate the inputs during training.</li>
          <li>UDI and Product ID are serial tracking numbers and must be discarded.</li>
          <li>TWF, HDF, PWF, OSF, and RNF are post-failure root-cause codes and must be strictly excluded.</li>
          <li>Categorical 'Type' is transformed into Type_M and Type_H via OneHotEncoder(drop='first').</li>
          <li>StandardScaler is fitted ONLY on the 7,000 training records to prevent distribution snooping.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 4: Feature Engineering Lab</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
