import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  Database,
  Flame,
  Globe,
  GraduationCap,
  Layers,
  MapPin,
  Monitor,
  Scale,
  Send,
  Server,
  ShieldCheck,
  Sliders,
  Sparkles,
  Split,
  Target,
  Wrench,
  X,
} from "lucide-react";

interface KnowledgeMapProps {
  onSelectChapter: (chapterNumber: number) => void;
  onClose: () => void;
}

export const KnowledgeMap: React.FC<KnowledgeMapProps> = ({
  onSelectChapter,
  onClose,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<number>(1);

  const nodes = [
    {
      id: 1,
      name: "1. Raw Benchmark Dataset",
      chapterTarget: 2,
      category: "Data",
      icon: Database,
      short: "10,000 synthetic records with severe 3.39% failure imbalance.",
      details:
        "UCI Machine Learning Repository AI4I 2020 Predictive Maintenance Dataset (ID: 601). 9,661 normal machine cycles vs 339 failure cycles across Types L, M, and H.",
      keyMetric: "10,000 records • 3.39% Failures",
    },
    {
      id: 2,
      name: "2. Preprocessing & Leakage Control",
      chapterTarget: 3,
      category: "Engineering",
      icon: ShieldCheck,
      short: "Excluding identifiers and post-failure root-cause codes.",
      details:
        "To prevent target leakage, UDI and Product ID (identifiers) and TWF, HDF, PWF, OSF, RNF (post-failure symptoms) are strictly stripped. Type is OneHotEncoded into Type_M and Type_H.",
      keyMetric: "7 Columns Dropped • OneHotEncoder",
    },
    {
      id: 3,
      name: "3. Physics Feature Engineering",
      chapterTarget: 4,
      category: "Engineering",
      icon: Flame,
      short: "Deriving Delta T, Mechanical Power, and Wear-Load.",
      details:
        "Derives three physical variables: Temperature Difference (Process - Air), Mechanical Power in kW ((Torque * RPM * 2pi)/60000), and Wear-Load (Tool Wear * Torque).",
      keyMetric: "3 Derived Features • 40.4% Importance",
    },
    {
      id: 4,
      name: "4. Stratified Data Splitting",
      chapterTarget: 5,
      category: "Validation",
      icon: Split,
      short: "Strict 70% Train, 15% Validation, 15% Test partition.",
      details:
        "Stratification preserves the ~3.39% failure rate across all three sets. Scalers are fitted ONLY on the 7,000 training records to prevent distribution snooping.",
      keyMetric: "7,000 / 1,500 / 1,500 Split",
    },
    {
      id: 5,
      name: "5. Model Ablation Study",
      chapterTarget: 7,
      category: "Machine Learning",
      icon: BarChart3,
      short: "Empirical comparison of Logistic Regression vs Random Forest.",
      details:
        "Evaluated on 1,500 validation samples. Random Forest with engineered features achieved 0.8155 F1 vs 0.2867 for Logistic Regression, slashing false alarms by 61.5%.",
      keyMetric: "RF F1: 0.8155 vs LogReg: 0.2867",
    },
    {
      id: 6,
      name: "6. Threshold Optimization",
      chapterTarget: 9,
      category: "Machine Learning",
      icon: Sliders,
      short: "Shifting cutoff from 0.50 to optimal 0.56 on validation data.",
      details:
        "Validation-guided tuning from 0.50 to 0.56 cut false alarms by 40% (from 10 to 6 FP) while maintaining 80.39% recall and peaking validation F1 at 0.8367.",
      keyMetric: "Threshold 0.56 • -40% False Positives",
    },
    {
      id: 7,
      name: "7. Final Held-Out Test Evaluation",
      chapterTarget: 8,
      category: "Evaluation",
      icon: Target,
      short: "One-time unbiased evaluation on 1,500 untouched test records.",
      details:
        "Reported test results: 98.80% Accuracy, 0.8235 Precision, 0.8235 Recall, 0.8235 F1-Score, 0.8905 PR-AUC, and 0.9876 ROC-AUC. Confusion matrix: TN=1440, FP=9, FN=9, TP=42.",
      keyMetric: "Test F1: 0.8235 • 98.80% Accuracy",
    },
    {
      id: 8,
      name: "8. FastAPI Backend Architecture",
      chapterTarget: 10,
      category: "Deployment",
      icon: Server,
      short: "Asynchronous Python REST API running in-memory model service.",
      details:
        "FastAPI loads the trained 2.4 MB model.joblib singleton into memory. Pydantic validates inputs and outputs risk recommendations in sub-5ms latency.",
      keyMetric: "FastAPI • Sub-5ms Inference",
    },
    {
      id: 9,
      name: "9. React 18 Frontend Client",
      chapterTarget: 10,
      category: "Deployment",
      icon: Monitor,
      short: "Reactive TypeScript dashboard with diagnostic telemetry forms.",
      details:
        "React 18 + Vite + Tailwind CSS deployed on Vercel. Provides interactive condition entry, real-time risk gauges, preset machine profiles, and decision tree node visualizers.",
      keyMetric: "React 18 + TypeScript • Vercel",
    },
    {
      id: 10,
      name: "10. Human Decision Support",
      chapterTarget: 12,
      category: "Impact",
      icon: Sparkles,
      short: "Actionable maintenance advice for factory engineers.",
      details:
        "Advisory prototype delivering calibrated failure probabilities and component-specific maintenance recommendations before physical breakdown occurs.",
      keyMetric: "Advisory Tool • Proactive Safety",
    },
  ];

  const activeNode = nodes.find((n) => n.id === selectedNodeId)!;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-lg max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-600" />
            <h2 className="text-lg font-bold text-slate-900">
              MachineGuard AI — Project Knowledge Map
            </h2>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            An interactive concept graph linking raw telemetry data to live predictive maintenance decisions.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors"
          aria-label="Close Knowledge Map"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Connected Visual Pipeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {nodes.map((node) => {
          const isSelected = selectedNodeId === node.id;
          const Icon = node.icon;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedNodeId(node.id)}
              className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                isSelected
                  ? "border-teal-600 bg-teal-50/80 ring-2 ring-teal-400 shadow-xs"
                  : "border-slate-200 bg-slate-50/70 hover:bg-slate-100"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isSelected ? "bg-teal-600 text-white" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 font-mono">
                    Node #{node.id}
                  </span>
                </div>

                <h3
                  className={`text-xs font-bold leading-tight ${
                    isSelected ? "text-teal-950" : "text-slate-900"
                  }`}
                >
                  {node.name}
                </h3>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">{node.short}</p>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px]">
                <span className="font-semibold text-teal-700">{node.category}</span>
                <span className="text-slate-400">→</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Node Inspector Drawer */}
      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs">
              {activeNode.id}
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                {activeNode.category} Layer
              </span>
              <h3 className="text-base font-bold text-slate-900">{activeNode.name}</h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded border border-slate-200 text-slate-700">
              {activeNode.keyMetric}
            </span>
            <button
              type="button"
              onClick={() => {
                onSelectChapter(activeNode.chapterTarget);
                onClose();
              }}
              className="flex items-center gap-1.5 px-3 py-1 bg-teal-600 text-white rounded-md font-semibold text-xs hover:bg-teal-700 shadow-2xs"
            >
              <span>Jump to Chapter {activeNode.chapterTarget}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="text-xs text-slate-700 leading-relaxed">
          {activeNode.details}
        </p>
      </div>
    </div>
  );
};
