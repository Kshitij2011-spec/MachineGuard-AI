import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  HelpCircle,
  Info,
  Layers,
  Lightbulb,
  RotateCcw,
  Sliders,
  Sparkles,
  Target,
  XCircle,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter8MetricsProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter8Metrics: React.FC<Chapter8MetricsProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  // Live Confusion Matrix sandbox inputs
  const [tn, setTn] = useState<number>(1440);
  const [fp, setFp] = useState<number>(9);
  const [fn, setFn] = useState<number>(9);
  const [tp, setTp] = useState<number>(42);

  // Recalculations with zero-division handling
  const calcMetrics = useMemo(() => {
    const total = tn + fp + fn + tp;
    const accuracy = total > 0 ? (tn + tp) / total : 0;
    const precision = tp + fp > 0 ? tp / (tp + fp) : 0;
    const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
    const f1 =
      precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const specificity = tn + fp > 0 ? tn / (tn + fp) : 0;

    return {
      total,
      accuracy,
      precision,
      recall,
      f1,
      specificity,
    };
  }, [tn, fp, fn, tp]);

  const resetToOfficialTestMatrix = () => {
    setTn(1440);
    setFp(9);
    setFn(9);
    setTp(42);
  };

  const isOfficialMatrix = tn === 1440 && fp === 9 && fn === 9 && tp === 42;

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 8</span>
          <span>•</span>
          <span>Evaluation Metrics</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Understanding Evaluation Metrics & The Confusion Matrix
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          How do we know if an AI model is trustworthy? In imbalanced problems, relying on a single overall percentage is dangerous. We must dissect every type of correct call and every type of mistake.
        </p>
      </div>

      {/* The 6 Core Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {/* Metric 1 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Metric 1
          </span>
          <h2 className="text-sm font-bold text-slate-900">Accuracy</h2>
          <p className="text-xs text-slate-600 italic">
            “Out of all predictions made, what fraction was correct?”
          </p>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
            Acc = (TN + TP) / Total
          </div>
          <p className="text-[11px] text-amber-700">
            ⚠️ Can be deceptive if 96.6% of records are already normal.
          </p>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
            Metric 2
          </span>
          <h2 className="text-sm font-bold text-slate-900">Precision (Positive Predictive Value)</h2>
          <p className="text-xs text-slate-600 italic">
            “When the model flags a failure, how often is it actually right?”
          </p>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
            Prec = TP / (TP + FP)
          </div>
          <p className="text-[11px] text-blue-700">
            Measures false alarm rate. High precision means technicians trust the alerts.
          </p>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">
            Metric 3
          </span>
          <h2 className="text-sm font-bold text-slate-900">Recall (Sensitivity / Detection Rate)</h2>
          <p className="text-xs text-slate-600 italic">
            “Out of all real failures that occurred, how many did the model catch?”
          </p>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
            Rec = TP / (TP + FN)
          </div>
          <p className="text-[11px] text-emerald-700">
            Safety-critical. Missed failures (FN) cause catastrophic shop floor downtime.
          </p>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] font-bold text-purple-600 uppercase tracking-wider block">
            Metric 4
          </span>
          <h2 className="text-sm font-bold text-slate-900">F1-Score</h2>
          <p className="text-xs text-slate-600 italic">
            “A single harmonic balance between Precision and Recall.”
          </p>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
            F1 = (2 × Prec × Rec) / (Prec + Rec)
          </div>
          <p className="text-[11px] text-purple-700">
            Forces both precision and recall to be high simultaneously.
          </p>
        </div>

        {/* Metric 5 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider block">
            Metric 5
          </span>
          <h2 className="text-sm font-bold text-slate-900">ROC-AUC (0.9876)</h2>
          <p className="text-xs text-slate-600 italic">
            “How effectively does the model rank failures above normal machines?”
          </p>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
            Area Under True Positive Rate vs False Positive Rate
          </div>
          <p className="text-[11px] text-teal-700">
            A score of 1.0 means perfect ranking order; 0.5 is random guessing.
          </p>
        </div>

        {/* Metric 6 */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">
            Metric 6
          </span>
          <h2 className="text-sm font-bold text-slate-900">PR-AUC (0.8905)</h2>
          <p className="text-xs text-slate-600 italic">
            “Precision-Recall trade-off area specifically for the rare failure class.”
          </p>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 font-mono text-[11px] text-slate-700">
            Average Precision across all cutoffs
          </div>
          <p className="text-[11px] text-amber-700">
            The gold standard for imbalanced maintenance problems.
          </p>
        </div>
      </div>

      {/* The Official Test Confusion Matrix Breakdown */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Target className="w-4 h-4 text-blue-600" />
              <span>Official Reported Test Confusion Matrix (1,500 Unseen Machines)</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Evaluated strictly on the untouched 1,500 test set (1,449 normal machines, 51 true failures):
            </p>
          </div>

          <span className="text-xs font-semibold px-2.5 py-1 rounded bg-purple-100 text-purple-800 border border-purple-200">
            Evaluated at Optimal Threshold = 0.56
          </span>
        </div>

        {/* Visual 2x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* True Negative */}
          <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50/50 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-emerald-900 uppercase tracking-wide">
                True Negatives (TN)
              </span>
              <span className="text-2xl font-extrabold text-emerald-700 font-mono">1,440</span>
            </div>
            <p className="text-xs text-emerald-800 leading-relaxed">
              <strong>Actual Normal → Predicted Normal.</strong> 1,440 healthy machine cycles correctly cleared to continue manufacturing without interruption (99.38% specificity).
            </p>
          </div>

          {/* False Positive */}
          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/50 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-amber-900 uppercase tracking-wide">
                False Positives (FP) — False Alarms
              </span>
              <span className="text-2xl font-extrabold text-amber-700 font-mono">9</span>
            </div>
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Actual Normal → Predicted Failure.</strong> Only 9 false maintenance dispatches out of 1,449 normal cycles. A technician inspects the machine and finds it intact.
            </p>
          </div>

          {/* False Negative */}
          <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-rose-900 uppercase tracking-wide">
                False Negatives (FN) — Missed Failures
              </span>
              <span className="text-2xl font-extrabold text-rose-700 font-mono">9</span>
            </div>
            <p className="text-xs text-rose-800 leading-relaxed">
              <strong>Actual Failure → Predicted Normal.</strong> 9 failures were missed by the model. These machines failed during machining without receiving an advance warning.
            </p>
          </div>

          {/* True Positive */}
          <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/50 space-y-1.5">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-blue-900 uppercase tracking-wide">
                True Positives (TP) — Catastrophes Prevented
              </span>
              <span className="text-2xl font-extrabold text-blue-700 font-mono">42</span>
            </div>
            <p className="text-xs text-blue-800 leading-relaxed">
              <strong>Actual Failure → Predicted Failure.</strong> 42 impending tool crashes, motor overloads, and heat dissipation failures caught in advance, saving production!
            </p>
          </div>
        </div>

        {/* Mathematical Derivation Box */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-2">
          <span className="font-bold text-slate-800 uppercase text-[10px] tracking-wider block">
            How This Exact Matrix Generates the Final Reported Test Scores:
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px] text-slate-700">
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 font-sans block">Accuracy</span>
              <strong>(1440 + 42) / 1500 = 98.80%</strong>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 font-sans block">Precision</span>
              <strong>42 / (42 + 9) = 0.8235</strong>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 font-sans block">Recall</span>
              <strong>42 / (42 + 9) = 0.8235</strong>
            </div>
            <div className="bg-white p-2 rounded border border-slate-200">
              <span className="text-[10px] text-slate-400 font-sans block">F1-Score</span>
              <strong>2*(0.8235*0.8235)/(2*0.8235) = 0.8235</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Confusion Matrix Sandbox */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-blue-600" />
              <span>Interactive Confusion Matrix Sandbox: Experiment with Any Counts</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Change the values below to see how false alarms and missed failures reshape accuracy, precision, and recall:
            </p>
          </div>

          <button
            type="button"
            onClick={resetToOfficialTestMatrix}
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset to Official Test Matrix
          </button>
        </div>

        {/* 4 Interactive Steppers */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">TN (Normal Correct)</span>
            <input
              type="number"
              min="0"
              max="5000"
              value={tn}
              onChange={(e) => setTn(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full font-mono font-bold text-sm bg-white border border-slate-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">FP (False Alarms)</span>
            <input
              type="number"
              min="0"
              max="500"
              value={fp}
              onChange={(e) => setFp(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full font-mono font-bold text-sm bg-white border border-slate-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">FN (Missed Failures)</span>
            <input
              type="number"
              min="0"
              max="500"
              value={fn}
              onChange={(e) => setFn(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full font-mono font-bold text-sm bg-white border border-slate-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1">
            <span className="text-[10px] font-bold text-slate-500 uppercase block">TP (Failures Caught)</span>
            <input
              type="number"
              min="0"
              max="500"
              value={tp}
              onChange={(e) => setTp(Math.max(0, parseInt(e.target.value) || 0))}
              className="w-full font-mono font-bold text-sm bg-white border border-slate-300 rounded px-2 py-1 focus:ring-1 focus:ring-blue-500 focus:outline-hidden"
            />
          </div>
        </div>

        {/* Sandbox Recalculated Output Bar */}
        <div className="p-4 rounded-lg bg-blue-50/70 border border-blue-200 space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold text-blue-950 uppercase text-[10px]">
              Live Calculated Metrics from Your Numbers ({calcMetrics.total} Total Samples):
            </span>
            {isOfficialMatrix && (
              <span className="text-[10px] font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                Matches Official Test Results ✓
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div className="bg-white p-2.5 rounded border border-blue-200">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Accuracy</span>
              <span className="text-base font-extrabold text-slate-900 font-mono">
                {(calcMetrics.accuracy * 100).toFixed(2)}%
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-blue-200">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Precision</span>
              <span className="text-base font-extrabold text-blue-700 font-mono">
                {calcMetrics.precision.toFixed(4)}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-blue-200">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Recall</span>
              <span className="text-base font-extrabold text-emerald-700 font-mono">
                {calcMetrics.recall.toFixed(4)}
              </span>
            </div>
            <div className="bg-white p-2.5 rounded border border-blue-200">
              <span className="text-[10px] text-slate-500 block uppercase font-bold">F1-Score</span>
              <span className="text-base font-extrabold text-purple-700 font-mono">
                {calcMetrics.f1.toFixed(4)}
              </span>
            </div>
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
          <li>True Positives (42) and True Negatives (1,440) are correct predictions; False Positives (9) are false alarms; False Negatives (9) are missed failures.</li>
          <li>Precision (0.8235) measures how many flagged machines actually failed; Recall (0.8235) measures how many total failures were caught.</li>
          <li>F1-Score (0.8235) is the harmonic mean balancing precision and recall.</li>
          <li>ROC-AUC (0.9876) and PR-AUC (0.8905) evaluate ranking performance across all decision thresholds.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 9: The Threshold Lab</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
