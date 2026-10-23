import React, { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Binary,
  CheckCircle2,
  ChevronRight,
  GitBranch,
  HelpCircle,
  Layers,
  Lightbulb,
  Play,
  RotateCcw,
  Sliders,
  TrendingUp,
  XCircle,
} from "lucide-react";

interface Chapter6ModelsProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter6Models: React.FC<Chapter6ModelsProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  // Logistic Regression Sigmoid State
  const [logitScore, setLogitScore] = useState<number>(1.2);
  const [decisionThreshold, setDecisionThreshold] = useState<number>(0.5);

  // Decision Tree Interactive Step-through State
  const [currentStep, setCurrentStep] = useState<"root" | "left" | "right" | "leaf_normal" | "leaf_hdf" | "leaf_osf">("root");

  // Random Forest Multi-Tree Voting Simulator State
  const [isSimulatingVoting, setIsSimulatingVoting] = useState<boolean>(false);
  const [treeVotes, setTreeVotes] = useState<number[]>([0.84, 0.76, 0.91, 0.42, 0.88]);

  // Logistic Regression Probability Calculation
  const sigmoidProb = useMemo(() => {
    return 1.0 / (1.0 + Math.exp(-logitScore));
  }, [logitScore]);

  const isLogitFailure = sigmoidProb >= decisionThreshold;

  // Random Forest Ensemble Average
  const ensembleAverage = useMemo(() => {
    const sum = treeVotes.reduce((acc, v) => acc + v, 0);
    return Number((sum / treeVotes.length).toFixed(3));
  }, [treeVotes]);

  const runRandomVotingSimulation = () => {
    setIsSimulatingVoting(true);
    // Generate slight variations around an illustrative high-risk machine
    setTimeout(() => {
      const newVotes = [
        Number((0.75 + Math.random() * 0.2).toFixed(2)),
        Number((0.70 + Math.random() * 0.25).toFixed(2)),
        Number((0.80 + Math.random() * 0.18).toFixed(2)),
        Number((0.35 + Math.random() * 0.3).toFixed(2)), // occasional disagreement
        Number((0.82 + Math.random() * 0.15).toFixed(2)),
      ];
      setTreeVotes(newVotes);
      setIsSimulatingVoting(false);
    }, 400);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 6</span>
          <span>•</span>
          <span>Algorithmic Intuition</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Understanding the Machine-Learning Models Visually
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          How does an algorithm actually turn numbers into a prediction? We examine our two candidates from first principles: the smooth, linear probability curve of <strong>Logistic Regression</strong> and the multi-tree consensus of <strong>Random Forest</strong>.
        </p>
      </div>

      {/* Part 1: Logistic Regression & Sigmoid Curve */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-blue-100 text-blue-800 flex items-center justify-center font-bold text-xs">
              1
            </span>
            <h2 className="text-base font-bold text-slate-900">
              Logistic Regression: Mapping Signals to Probabilities
            </h2>
          </div>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            Logistic Regression calculates a weighted sum of inputs ($z = w_1 x_1 + w_2 x_2 + \dots + b$). It then passes $z$ through an S-shaped mathematical curve called the <strong>Sigmoid function</strong> to squash any score into a neat probability between 0% and 100%.
          </p>
        </div>

        {/* Interactive Sigmoid Playground */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-slate-700">
              Interactive Sigmoid Simulator (Educational Illustration):
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              P(Failure) = 1 / (1 + e^-z)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            {/* Input Slider */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Combined Linear Stress Score ($z$)</span>
                  <span className="font-mono font-bold text-blue-700">{logitScore.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="-4.0"
                  max="4.0"
                  step="0.1"
                  value={logitScore}
                  onChange={(e) => setLogitScore(parseFloat(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>-4.0 (Very Low Stress)</span>
                  <span>0.0 (50/50 Neutral)</span>
                  <span>+4.0 (Extreme Stress)</span>
                </div>
              </div>

              {/* Threshold Slider */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700">Decision Threshold ($\tau$)</span>
                  <span className="font-mono font-bold text-slate-700">{decisionThreshold.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="0.9"
                  step="0.05"
                  value={decisionThreshold}
                  onChange={(e) => setDecisionThreshold(parseFloat(e.target.value))}
                  className="w-full accent-slate-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>0.10 (Sensitive)</span>
                  <span>0.50 (Default)</span>
                  <span>0.90 (Conservative)</span>
                </div>
              </div>
            </div>

            {/* Output Visualizer */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 text-center space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                Calculated Failure Probability
              </span>
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-3xl font-extrabold text-blue-700 font-mono">
                  {(sigmoidProb * 100).toFixed(1)}%
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  (P = {sigmoidProb.toFixed(3)})
                </span>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-center gap-2">
                <span className="text-xs text-slate-600">Decision Cutoff ({decisionThreshold.toFixed(2)}):</span>
                {isLogitFailure ? (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
                    ⚠️ Failure Predicted
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    ✓ Normal Operation
                  </span>
                )}
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 italic">
            *Note: This probability slider is an educational visualization of the sigmoid transformation, not the final trained Random Forest model.
          </p>
        </div>
      </div>

      {/* Part 2: Decision Tree Visual Traversal */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-teal-100 text-teal-800 flex items-center justify-center font-bold text-xs">
              2
            </span>
            <h2 className="text-base font-bold text-slate-900">
              Decision Tree: Learning a Hierarchy of Questions
            </h2>
          </div>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            A Decision Tree splits the data like a flowchart. At each node, it picks the feature and threshold that best separates failures from normal machines using <strong>Gini Impurity</strong>.
          </p>
        </div>

        {/* Step-by-Step Interactive Toy Tree Walkthrough */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">
              Interactive Tree Traversal (Click choices to walk through):
            </span>
            <button
              type="button"
              onClick={() => setCurrentStep("root")}
              className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 font-semibold"
            >
              <RotateCcw className="w-3 h-3" /> Reset Tree
            </button>
          </div>

          {/* Root Node */}
          <div className="space-y-3">
            <div
              className={`p-3.5 rounded-lg border transition-all text-xs max-w-md mx-auto text-center ${
                currentStep === "root"
                  ? "bg-blue-50 border-blue-500 ring-2 ring-blue-300 font-bold text-blue-950"
                  : "bg-white border-slate-300 text-slate-700"
              }`}
            >
              <span className="text-[10px] text-slate-500 font-sans block mb-0.5">
                Root Node #0 • Gini = 0.065
              </span>
              <span className="text-sm">Is Spindle Torque &gt; 58.0 Nm?</span>
              <div className="flex justify-center gap-4 mt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep("right")}
                  className="px-3 py-1 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 text-xs shadow-2xs"
                >
                  Yes (Heavy Torque) →
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep("left")}
                  className="px-3 py-1 rounded bg-slate-200 text-slate-800 font-semibold hover:bg-slate-300 text-xs"
                >
                  ← No (Normal Torque)
                </button>
              </div>
            </div>

            {/* Level 1 Nodes */}
            {(currentStep === "left" || currentStep === "leaf_normal") && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs max-w-md mx-auto text-center space-y-2 animate-fade-in">
                <span className="text-[10px] text-emerald-700 font-sans block mb-0.5">
                  Leaf Node • Gini = 0.008 (Purity: 99.6% Normal)
                </span>
                <span className="font-bold text-sm block">Torque is in nominal range (≤ 58 Nm)</span>
                <p className="text-[11px] text-emerald-800">
                  Tool wear is moderate and mechanical power is stable. Model classifies machine as <strong>Normal Operation (0)</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentStep("root")}
                  className="px-3 py-1 bg-white border border-emerald-300 rounded text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  Restart Traversal
                </button>
              </div>
            )}

            {(currentStep === "right" || currentStep === "leaf_hdf" || currentStep === "leaf_osf") && (
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-300 text-amber-950 text-xs max-w-md mx-auto text-center space-y-2 animate-fade-in">
                <span className="text-[10px] text-amber-700 font-sans block mb-0.5">
                  Internal Branch Node #2 • Gini = 0.320
                </span>
                <span className="font-bold text-sm block">Is Cumulative Tool Wear &gt; 180 min?</span>
                <div className="flex justify-center gap-4 mt-2">
                  <button
                    type="button"
                    onClick={() => setCurrentStep("leaf_osf")}
                    className="px-3 py-1 rounded bg-rose-600 text-white font-semibold hover:bg-rose-700 text-xs shadow-2xs"
                  >
                    Yes (Worn Tool) →
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrentStep("leaf_hdf")}
                    className="px-3 py-1 rounded bg-slate-200 text-slate-800 font-semibold hover:bg-slate-300 text-xs"
                  >
                    ← No (Fresh Tool)
                  </button>
                </div>
              </div>
            )}

            {/* Level 2 Leaf Nodes */}
            {currentStep === "leaf_osf" && (
              <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-400 text-rose-950 text-xs max-w-md mx-auto text-center space-y-2 animate-fade-in">
                <span className="text-[10px] text-rose-700 font-sans block mb-0.5">
                  Leaf Node • Gini = 0.040 (High Failure Concentration)
                </span>
                <span className="font-bold text-sm text-rose-800 block">
                  ⚠️ Severe Overstrain & Tool Wear Failure!
                </span>
                <p className="text-[11px] text-rose-900 leading-relaxed">
                  Both Torque (&gt;58 Nm) and Tool Wear (&gt;180 min) are critically elevated. The wear-load exceeds safety limits. Predicted Class: <strong>Machine Failure (1)</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentStep("root")}
                  className="px-3 py-1 bg-white border border-rose-300 rounded text-xs font-semibold text-rose-800 hover:bg-rose-100"
                >
                  Restart Traversal
                </button>
              </div>
            )}

            {currentStep === "leaf_hdf" && (
              <div className="p-3.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-800 text-xs max-w-md mx-auto text-center space-y-2 animate-fade-in">
                <span className="text-[10px] text-slate-500 font-sans block mb-0.5">
                  Leaf Node • Mixed Ambiguous Region
                </span>
                <span className="font-bold text-sm block">Torque is high, but tool is still sharp</span>
                <p className="text-[11px] text-slate-600 leading-relaxed">
                  The machine can withstand transient high torque if the cutting edge is intact. Model continues down deeper thermal checks.
                </p>
                <button
                  type="button"
                  onClick={() => setCurrentStep("root")}
                  className="px-3 py-1 bg-white border border-slate-300 rounded text-xs font-semibold text-slate-800 hover:bg-slate-200"
                >
                  Restart Traversal
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Part 3: Random Forest Multi-Tree Consensus */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-xs">
              3
            </span>
            <h2 className="text-base font-bold text-slate-900">
              Random Forest: Combining 150 Trees into an Ensemble
            </h2>
          </div>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            <strong className="text-slate-900">
              “A Random Forest combines predictions from many decision trees instead of relying on just one tree.”
            </strong>{" "}
            A single tree is prone to high variance (it can easily memorize noise). In a Random Forest, 150 separate trees are trained on random bootstrapped subsets of data and random feature splits. Their individual votes are averaged together for a robust, stable probability.
          </p>
        </div>

        {/* Multi-Tree Voting Simulator */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-bold text-slate-800 block">
                Ensemble Voting Simulator (5 Constituent Tree Sample):
              </span>
              <span className="text-[11px] text-slate-500">
                Click simulate to test how decorrelated trees vote on a high-stress cutting cycle:
              </span>
            </div>
            <button
              type="button"
              disabled={isSimulatingVoting}
              onClick={runRandomVotingSimulation}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-purple-600 text-white font-semibold text-xs hover:bg-purple-700 transition-colors shadow-2xs disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isSimulatingVoting ? "Voting..." : "Simulate Tree Votes"}</span>
            </button>
          </div>

          {/* The 5 Tree Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
            {treeVotes.map((prob, idx) => (
              <div
                key={idx}
                className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs space-y-1"
              >
                <span className="text-[10px] font-bold text-slate-500 uppercase block">
                  Tree #{idx * 30 + 1}
                </span>
                <span
                  className={`text-lg font-extrabold font-mono block ${
                    prob >= 0.5 ? "text-rose-600" : "text-emerald-600"
                  }`}
                >
                  {(prob * 100).toFixed(0)}%
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  vote: {prob >= 0.5 ? "Failure" : "Normal"}
                </span>
              </div>
            ))}
          </div>

          {/* Ensemble Consensus Bar */}
          <div className="p-4 rounded-lg bg-purple-50 border border-purple-200 flex flex-wrap items-center justify-between gap-3 text-purple-950">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wide text-purple-800 block">
                Final Ensemble Aggregated Probability (Average):
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-extrabold text-purple-900 font-mono">
                  {(ensembleAverage * 100).toFixed(1)}%
                </span>
                <span className="text-xs font-semibold text-purple-700">
                  (Consensus Score = {ensembleAverage})
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-bold uppercase tracking-wide text-purple-800 block">
                Final Decision (Threshold 0.56):
              </span>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold mt-0.5 ${
                  ensembleAverage >= 0.56
                    ? "bg-rose-600 text-white shadow-2xs"
                    : "bg-emerald-600 text-white shadow-2xs"
                }`}
              >
                {ensembleAverage >= 0.56 ? "⚠️ Flagged for Maintenance" : "✓ Cleared to Operate"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Direct Comparison Matrix Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-slate-900">
          Direct Comparison: Logistic Regression vs Random Forest
        </h2>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Property</th>
                <th className="py-2.5 px-3">Logistic Regression</th>
                <th className="py-2.5 px-3">Random Forest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Core Concept</td>
                <td className="py-2.5 px-3">Weighted linear boundary passed through a sigmoid function.</td>
                <td className="py-2.5 px-3">Ensemble of 150 bagged decision trees voting together.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Key Strength</td>
                <td className="py-2.5 px-3">Extremely fast, transparent, and easy to interpret coefficients.</td>
                <td className="py-2.5 px-3">Learns complex nonlinear interactions; highly resilient to noise and outliers.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Key Limitation</td>
                <td className="py-2.5 px-3">Cannot model nonlinear feature combinations without manual engineering.</td>
                <td className="py-2.5 px-3">More computationally demanding; harder to inspect all 150 trees at once.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Role in This Project</td>
                <td className="py-2.5 px-3 font-semibold text-blue-700">Baseline benchmark for ablation study.</td>
                <td className="py-2.5 px-3 font-semibold text-purple-700">Primary model selected for production deployment.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* What You Should Understand Summary Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 space-y-3 text-blue-950">
        <div className="flex items-center gap-2 font-bold text-sm text-blue-900">
          <Lightbulb className="w-4 h-4 text-blue-600" />
          <span>What You Should Understand Before Moving Forward</span>
        </div>
        <ul className="text-xs space-y-1.5 list-disc list-inside text-blue-900/90 leading-relaxed">
          <li>Logistic Regression estimates probabilities using the sigmoid curve: P = 1 / (1 + e^-z).</li>
          <li>A Decision Tree splits data based on questions that reduce Gini impurity at each node.</li>
          <li>A Random Forest averages predictions from 150 decorrelated trees to reduce variance.</li>
          <li>Logistic Regression served as our baseline; Random Forest was chosen as our primary production model.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 7: Why We Picked Random Forest</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
