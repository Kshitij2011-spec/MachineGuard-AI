import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  HelpCircle,
  Layers,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sliders,
  TrendingUp,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter9ThresholdProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter9Threshold: React.FC<Chapter9ThresholdProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  // Interactive Probability vs Threshold Simulator State
  const [machineProb, setMachineProb] = useState<number>(0.53);
  const [activeThreshold, setActiveThreshold] = useState<number>(0.50);

  // Active comparison state
  const [selectedPresetThreshold, setSelectedPresetThreshold] = useState<"0.50" | "0.56">("0.56");

  const tuning = PROJECT_FACTS.thresholdTuning;
  const isFailureAlert = machineProb >= activeThreshold;

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 9</span>
          <span>•</span>
          <span>Decision Boundary Optimization</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          The Classification Threshold Lab
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          A machine learning model does not directly output “Yes” or “No”. It calculates a continuous probability (e.g. 0.53). A separate dial—the <strong>Classification Threshold</strong>—decides where to draw the line between normal operation and a maintenance alert.
        </p>
      </div>

      {/* Interactive Probability vs Threshold Sandbox */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-blue-600" />
            <span>Interactive Threshold Sandbox: Watch the Decision Flip</span>
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Move the simulated machine probability and threshold slider below to see how a small shift in the decision cutoff changes the maintenance recommendation:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center p-4 bg-slate-50 rounded-lg border border-slate-200">
          {/* Controls */}
          <div className="space-y-4">
            {/* Machine Probability Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-700">Machine Failure Probability ($P$)</span>
                <span className="font-mono font-bold text-blue-700">{(machineProb * 100).toFixed(1)}%</span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.0"
                step="0.01"
                value={machineProb}
                onChange={(e) => setMachineProb(parseFloat(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0.0% (Safe)</span>
                <span>Try 53%</span>
                <span>100.0% (Definite Crash)</span>
              </div>
            </div>

            {/* Threshold Slider */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-700">Classification Threshold ($\tau$)</span>
                <span className="font-mono font-bold text-slate-800">{activeThreshold.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.90"
                step="0.01"
                value={activeThreshold}
                onChange={(e) => setActiveThreshold(parseFloat(e.target.value))}
                className="w-full accent-slate-600 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>0.10 (High Sensitivity)</span>
                <span>0.50 (Default)</span>
                <span>0.56 (Optimal)</span>
              </div>
            </div>

            {/* Quick Preset Buttons */}
            <div className="flex gap-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setMachineProb(0.53);
                  setActiveThreshold(0.50);
                }}
                className="px-2.5 py-1 bg-white border border-slate-300 rounded text-slate-700 hover:bg-slate-100 font-semibold"
              >
                Test at Default (0.50)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMachineProb(0.53);
                  setActiveThreshold(0.56);
                }}
                className="px-2.5 py-1 bg-blue-100 border border-blue-300 rounded text-blue-800 hover:bg-blue-200 font-semibold"
              >
                Test at Tuned (0.56)
              </button>
            </div>
          </div>

          {/* Result Card */}
          <div className="bg-white p-5 rounded-lg border border-slate-200 text-center space-y-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Resulting Classification Outcome
            </span>

            <div className="inline-block">
              {isFailureAlert ? (
                <div className="px-4 py-2 rounded-lg bg-rose-100 border border-rose-300 text-rose-900 font-extrabold text-sm space-y-0.5">
                  <span className="block">⚠️ FAILURE RISK ALERT (1)</span>
                  <span className="text-[11px] font-normal block text-rose-700">
                    Probability {(machineProb * 100).toFixed(0)}% exceeds cutoff ({activeThreshold.toFixed(2)})
                  </span>
                </div>
              ) : (
                <div className="px-4 py-2 rounded-lg bg-emerald-100 border border-emerald-300 text-emerald-900 font-extrabold text-sm space-y-0.5">
                  <span className="block">✓ NORMAL OPERATION (0)</span>
                  <span className="text-[11px] font-normal block text-emerald-700">
                    Probability {(machineProb * 100).toFixed(0)}% is below cutoff ({activeThreshold.toFixed(2)})
                  </span>
                </div>
              )}
            </div>

            <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
              Notice what happens at <strong>53% probability</strong>: at default 0.50, an alarm sounds! But at optimal 0.56, the machine is allowed to finish its cycle without a false panic.
            </p>
          </div>
        </div>
      </div>

      {/* The Fundamental Trade-off */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-wide flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-blue-600" /> Lowering the Threshold (e.g. 0.35)
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong>Higher Recall, Lower Precision:</strong> The model sounds the alarm very easily. It catches almost every real failure (very few missed breakdowns), but generates many false alarms. Technicians waste time inspecting perfectly functional machines.
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-2">
          <span className="text-xs font-bold text-purple-700 uppercase tracking-wide flex items-center gap-1.5">
            <Scale className="w-4 h-4 text-purple-600" /> Raising the Threshold (e.g. 0.70)
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong>Higher Precision, Lower Recall:</strong> The model only sounds the alarm when it is exceptionally certain. False alarms are nearly eliminated, but borderline failure risks are ignored, risking catastrophic unpredicted crashes.
          </p>
        </div>
      </div>

      {/* Verified Validation Threshold Comparison Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Project Validation Threshold Optimization: 0.50 vs 0.56</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Conducted strictly on the 1,500-sample validation set. Click to compare the metrics:
            </p>
          </div>

          <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-100 text-xs font-medium">
            <button
              type="button"
              onClick={() => setSelectedPresetThreshold("0.50")}
              className={`px-3 py-1 rounded-md transition-colors ${
                selectedPresetThreshold === "0.50"
                  ? "bg-white text-slate-900 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Default (0.50)
            </button>
            <button
              type="button"
              onClick={() => setSelectedPresetThreshold("0.56")}
              className={`px-3 py-1 rounded-md transition-colors ${
                selectedPresetThreshold === "0.56"
                  ? "bg-blue-600 text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Tuned Optimal (0.56)
            </button>
          </div>
        </div>

        {/* Selected Threshold Metric Cards */}
        {selectedPresetThreshold === "0.50" ? (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-800">
                Default Threshold = 0.50 (Standard Textbook Cutoff)
              </span>
              <span className="text-slate-500 font-mono text-[11px]">1,500 Validation Records</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-white p-2.5 rounded border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">F1-Score</span>
                <span className="text-base font-extrabold text-blue-700 font-mono">0.8155</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Precision</span>
                <span className="text-base font-bold text-slate-800 font-mono">0.8077 (80.77%)</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Recall</span>
                <span className="text-base font-bold text-emerald-700 font-mono">0.8235 (82.35%)</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-slate-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">False Alarms</span>
                <span className="text-base font-extrabold text-amber-600 font-mono">10 FP</span>
              </div>
            </div>
            <p className="text-xs text-slate-600">
              At 0.50, the model identified 42 failures with 10 false alarms (Validation TN=1439, FP=10, FN=9, TP=42).
            </p>
          </div>
        ) : (
          <div className="p-4 rounded-lg bg-blue-50/70 border border-blue-200 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-blue-950 flex items-center gap-1.5">
                <span>Selected Optimal Threshold = 0.56 (Validation-Guided)</span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                  Peak F1 Winner
                </span>
              </span>
              <span className="text-blue-700 font-mono text-[11px]">1,500 Validation Records</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="bg-white p-2.5 rounded border border-blue-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">F1-Score</span>
                <span className="text-base font-extrabold text-blue-700 font-mono">0.8367 (+2.12%)</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-blue-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Precision</span>
                <span className="text-base font-extrabold text-blue-700 font-mono">0.8723 (+6.46%)</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-blue-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Recall</span>
                <span className="text-base font-bold text-emerald-700 font-mono">0.8039 (80.39%)</span>
              </div>
              <div className="bg-white p-2.5 rounded border border-blue-200">
                <span className="text-[10px] text-slate-400 uppercase font-bold block">False Alarms</span>
                <span className="text-base font-extrabold text-emerald-600 font-mono">6 FP (-40%)</span>
              </div>
            </div>
            <p className="text-xs text-blue-900 leading-relaxed">
              <strong>Why 0.56 was selected:</strong> Raising the threshold from 0.50 to 0.56 cut false alarms by <strong>40%</strong> (dropping from 10 FP to just 6 FP), boosting precision to 87.23% while still maintaining over 80% failure recall and peaking the validation F1-score at 0.8367!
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
          <li>Machine learning models output probabilities; a classification threshold converts that probability into a discrete action.</li>
          <li>Lower thresholds catch more failures (higher recall) but create more false alarms (lower precision).</li>
          <li>Threshold 0.56 was optimized strictly on the validation partition, slashing false alarms by 40% (from 10 to 6).</li>
          <li>The threshold optimization was locked in before ever touching the final test set.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 10: End-to-End System Architecture</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
