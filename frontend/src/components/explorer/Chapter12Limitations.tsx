import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Factory,
  HelpCircle,
  Layers,
  Lightbulb,
  Radio,
  ShieldAlert,
  ShieldCheck,
  TrendingDown,
  XCircle,
} from "lucide-react";

interface Chapter12LimitationsProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter12Limitations: React.FC<Chapter12LimitationsProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);

  const limitations = [
    {
      title: "1. Synthetic Benchmark Origin",
      desc: "The AI4I 2020 dataset was generated mathematically from physical simulation formulas. While realistic, real factory environments contain non-Gaussian sensor noise, electrical interference, and unmodeled machine vibrations.",
    },
    {
      title: "2. Single-Tool Milling Machine Focus",
      desc: "The model was trained exclusively on a single-axis CNC milling tool. It cannot be applied directly to multi-axis machining centers, stamping presses, or hydraulic injection molders without retraining.",
    },
    {
      title: "3. Point-in-Time Snapshot vs Time-Series Waveforms",
      desc: "The model analyzes individual frozen snapshots. Modern industrial monitoring increasingly uses continuous high-frequency vibration streams (accelerometer FFT acoustic spectra) to catch microscopic bearing defects.",
    },
    {
      title: "4. Risk of Base Rate & Concept Drift",
      desc: "If ambient factory temperatures shift in the summer (e.g. up to 310 K), or if a new workpiece alloy is introduced, the distribution of temperature differences and torque will drift, requiring periodic recalibration.",
    },
    {
      title: "5. Asymmetric Real-World Failure Costs",
      desc: "Our model achieves 9 False Positives and 9 False Negatives on 1,500 test samples. In real life, 9 missed failures could cause $250,000+ in damaged spindles, whereas 9 false alarms only cost 45 minutes of technician inspection.",
    },
    {
      title: "6. Advisory Decision Support vs Autonomous Cutoff",
      desc: "MachineGuard AI is strictly designed to alert human engineers with calibrated risk scores. It must never be wired directly to an emergency power cut-off switch without human verification.",
    },
  ];

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 12</span>
          <span>•</span>
          <span>Engineering Honesty & Real-World Safety</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Honest Limitations & Real-World Industrial Adoption
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          Great machine-learning engineers do not overhype their models. When defending your project to academic professors and industrial professionals, your credibility comes from understanding the boundaries and limitations of your work.
        </p>
      </div>

      {/* The 6 Real-World Limitations */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600" />
          <span>The 6 Honest Boundaries of This Project</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {limitations.map((lim, idx) => (
            <div
              key={idx}
              className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1"
            >
              <span className="font-bold text-slate-900 block">{lim.title}</span>
              <p className="text-slate-600 leading-relaxed">{lim.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive "Would You Deploy This Tomorrow?" Scenario */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div>
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
            Interactive Ethical & Practical Scenario
          </span>
          <h2 className="text-base font-bold text-slate-900">
            “Your factory manager asks: Can we deploy MachineGuard AI tomorrow to control our main production line?”
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Choose what you would advise as the lead engineer:
          </p>
        </div>

        <div className="space-y-2.5">
          {[
            {
              id: 1,
              title: "Option A: Deploy immediately as an autonomous controller that automatically shuts down machines.",
              grade: "Dangerous & Reckless",
              isRecommended: false,
              explanation:
                "Terrible idea! If the model triggers a false alarm on the main line, it unnecessarily halts an entire assembly plant, costing tens of thousands per minute. Autonomous power cutoff on unverified industrial telemetry violates safety standards.",
            },
            {
              id: 2,
              title: "Option B: Deploy in parallel 'Shadow Mode' as a decision-support advisor for human technicians.",
              grade: "Recommended Industry Best Practice ✓",
              isRecommended: true,
              explanation:
                "The gold standard engineering approach! The model runs silently in the background alongside human technicians for 60 to 90 days. Technicians receive risk alerts, inspect the physical machines, and verify whether the model's alerts correlate with actual physical wear before any automation is enabled.",
            },
            {
              id: 3,
              title: "Option C: Reject machine learning completely and stick strictly to calendar-based maintenance.",
              grade: "Overly Conservative & Costly",
              isRecommended: false,
              explanation:
                "Too conservative. While safety comes first, completely discarding data-driven intelligence means continuing to waste functional cutting tools and remaining vulnerable to mid-shift thermal and mechanical overstrains.",
            },
          ].map((option) => (
            <div
              key={option.id}
              onClick={() => setSelectedScenario(option.id)}
              className={`p-4 rounded-lg border cursor-pointer transition-all text-xs space-y-2 ${
                selectedScenario === option.id
                  ? option.isRecommended
                    ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-300"
                    : "border-rose-400 bg-rose-50/70 ring-2 ring-rose-200"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center justify-between font-bold">
                <span className="text-slate-900">{option.title}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ml-2 ${
                    option.isRecommended
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-rose-100 text-rose-800"
                  }`}
                >
                  {option.grade}
                </span>
              </div>

              {selectedScenario === option.id && (
                <div className="pt-2 border-t border-slate-200 text-slate-700 leading-relaxed">
                  <strong>Engineering Evaluation:</strong> {option.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Potential Future Extensions */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <Factory className="w-4 h-4 text-blue-600" />
          <span>Potential Real-World Applications & Future Research Extensions</span>
        </h2>
        <p className="text-xs text-slate-600">
          Be clear in your project viva: these are potential real-world applications and future research paths, distinct from the benchmark dataset completed in this project:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
            <span className="font-bold text-slate-900 block">Remaining Useful Life (RUL)</span>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Transition from binary Yes/No classification to regression estimating exact cutting hours left before insert failure.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
            <span className="font-bold text-slate-900 block">Vibration FFT Telemetry</span>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Integrate 10 kHz accelerometer vibration streams processed via Fast Fourier Transform (FFT) or 1D-CNNs for bearing fault detection.
            </p>
          </div>

          <div className="p-3 bg-slate-50 rounded border border-slate-200 space-y-1">
            <span className="font-bold text-slate-900 block">Automotive & Aerospace CNC</span>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Deploying calibrated decision-support models into high-value turbine blade and automotive cylinder milling centers.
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
          <li>The AI4I 2020 dataset is a synthetic benchmark; results must be validated on genuine machine telemetry before industrial adoption.</li>
          <li>MachineGuard AI is a decision-support advisory tool, not an autonomous machine power cutoff switch.</li>
          <li>Field deployment should begin in parallel 'shadow mode' alongside human maintenance experts.</li>
          <li>False negatives (missed failures) and false positives (false alarms) have very different financial and safety consequences in real factories.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Final Chapter: Viva Prep & Project Defence</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
