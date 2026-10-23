import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  DollarSign,
  HelpCircle,
  Lightbulb,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  Wrench,
  XCircle,
} from "lucide-react";

interface Chapter1ProblemProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter1Problem: React.FC<Chapter1ProblemProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  const [selectedStrategy, setSelectedStrategy] = useState<
    "reactive" | "preventive" | "predictive"
  >("predictive");

  // Quiz state
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showTechnicalDetails, setShowTechnicalDetails] = useState<boolean>(false);

  const strategies = [
    {
      id: "reactive" as const,
      name: "1. Reactive Maintenance",
      badge: "Run-to-Failure",
      badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
      icon: ShieldAlert,
      motto: "“If it isn't broken, don't touch it.”",
      description:
        "The machine is operated continuously until a component snaps or seizes. Maintenance only begins after an unexpected breakdown stops production.",
      pros: ["Zero upfront scheduling or monitoring overhead", "Maximizes immediate component usage"],
      cons: [
        "Unplanned catastrophic downtime ($10,000+ / hour)",
        "Severe collateral damage to spindle and motors",
        "Emergency overtime labor & expensive expedited replacement parts",
        "Worker safety hazards from mechanical fracturing",
      ],
      costProfile: "Highest Overall Cost (Unpredictable spikes)",
      downtimeRisk: "Critical / Unscheduled",
    },
    {
      id: "preventive" as const,
      name: "2. Preventive Maintenance",
      badge: "Calendar / Hour-Based",
      badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
      icon: Calendar,
      motto: "“Service it every 30 days regardless of condition.”",
      description:
        "Technicians inspect, oil, or replace cutting inserts at fixed calendar intervals or hours of operation, without knowing actual machine health.",
      pros: [
        "Predictable maintenance schedules and scheduled shutdowns",
        "Reduces unexpected catastrophic breakdowns compared to reactive",
      ],
      cons: [
        "Discards perfectly healthy tools early (high unnecessary consumable cost)",
        "Misses sudden failures caused by extreme heat spikes or mechanical overload between scheduled dates",
        "Significant labor hours spent inspecting machines that are running smoothly",
      ],
      costProfile: "High Fixed Cost (Wasted spare parts)",
      downtimeRisk: "Moderate (Still vulnerable to mid-cycle shocks)",
    },
    {
      id: "predictive" as const,
      name: "3. Predictive Maintenance",
      badge: "Condition-Based (MachineGuard AI)",
      badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
      icon: ShieldCheck,
      motto: "“Service it right when operating signals indicate danger.”",
      description:
        "Machine operating signals (temperatures, rotational speeds, shaft torque, accumulated wear) are analyzed by a machine learning model to estimate failure risk in advance.",
      pros: [
        "Eliminates up to 70% of unexpected breakdowns",
        "Maximizes tool life—components are only replaced when degradation is detected",
        "Maintenance is scheduled during planned shift changes without halting production",
        "Improves factory safety and lowers overall operating expenditure",
      ],
      cons: [
        "Requires clean telemetry data and disciplined data preprocessing",
        "Model predictions must be calibrated to avoid false alarms (unnecessary dispatches)",
        "Decision-support advisory: still requires human maintenance expertise",
      ],
      costProfile: "Lowest Long-Term Lifecycle Cost",
      downtimeRisk: "Lowest (Planned proactive interventions)",
    },
  ];

  const currentStrat = strategies.find((s) => s.id === selectedStrategy)!;

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 1</span>
          <span>•</span>
          <span>Foundation & Real-World Context</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Why Does MachineGuard AI Exist?
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          Imagine a high-precision computer-numerical-control (CNC) milling machine cutting parts in a busy automotive factory. If the cutting tool breaks mid-operation, the workpiece is ruined, the spindle motor can be destroyed, and production stops cold.
        </p>
      </div>

      {/* The 3 Approaches Comparison */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Comparing the 3 Industrial Maintenance Strategies
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Click each approach below to examine how it works, its trade-offs, and why industry is shifting toward predictive intelligence.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {strategies.map((strat) => {
            const isSelected = strat.id === selectedStrategy;
            const Icon = strat.icon;
            return (
              <button
                key={strat.id}
                type="button"
                onClick={() => setSelectedStrategy(strat.id)}
                className={`p-3.5 rounded-lg border text-left transition-all flex flex-col justify-between ${
                  isSelected
                    ? "border-blue-600 bg-blue-50/70 shadow-xs ring-1 ring-blue-500"
                    : "border-slate-200 bg-slate-50 hover:bg-slate-100/80"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <div
                    className={`w-8 h-8 rounded-md flex items-center justify-center ${
                      isSelected ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${strat.badgeColor}`}
                  >
                    {strat.badge}
                  </span>
                </div>
                <div>
                  <span
                    className={`text-sm font-bold block ${
                      isSelected ? "text-blue-900" : "text-slate-900"
                    }`}
                  >
                    {strat.name}
                  </span>
                  <p className="text-xs text-slate-500 italic mt-0.5">{strat.motto}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Strategy Detail View */}
        <div className="p-5 rounded-lg border border-slate-200 bg-slate-50/50 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span>{currentStrat.name}</span>
            </h3>
            <div className="flex items-center gap-3 text-xs">
              <span className="font-medium text-slate-500">
                Cost Profile: <strong className="text-slate-800">{currentStrat.costProfile}</strong>
              </span>
              <span>•</span>
              <span className="font-medium text-slate-500">
                Downtime Risk: <strong className="text-slate-800">{currentStrat.downtimeRisk}</strong>
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed">
            {currentStrat.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div className="bg-white p-3.5 rounded-md border border-slate-200">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wide flex items-center gap-1.5 mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" /> Advantages
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {currentStrat.pros.map((pro, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-500 mt-0.5 font-bold">✓</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-3.5 rounded-md border border-slate-200">
              <span className="text-xs font-bold text-rose-700 uppercase tracking-wide flex items-center gap-1.5 mb-2">
                <XCircle className="w-3.5 h-3.5" /> Major Limitations
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {currentStrat.cons.map((con, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-rose-500 mt-0.5 font-bold">✗</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* MachineGuard AI Objective & Animated Pipeline */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            The MachineGuard AI Mission & Data Flow
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            MachineGuard AI is designed to:
            <strong className="text-slate-900 block text-base font-semibold mt-1">
              “Use machine operating data to estimate failure risk and support proactive maintenance decisions.”
            </strong>
          </p>
        </div>

        {/* Visual Pipeline Flow */}
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
            End-to-End Conceptual Flow:
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center text-center">
            {/* Step 1 */}
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center font-bold text-xs mx-auto mb-1.5">
                1
              </div>
              <span className="text-xs font-bold text-slate-800 block">Machine Operates</span>
              <span className="text-[11px] text-slate-500">Spindle cutting workpiece</span>
            </div>

            <div className="hidden sm:flex justify-center text-slate-400">
              <ArrowRight className="w-4 h-4" />
            </div>

            {/* Step 2 */}
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs mx-auto mb-1.5">
                2
              </div>
              <span className="text-xs font-bold text-slate-800 block">Telemetry Logged</span>
              <span className="text-[11px] text-slate-500">RPM, Torque, Temps, Wear</span>
            </div>

            <div className="hidden sm:flex justify-center text-slate-400">
              <ArrowRight className="w-4 h-4" />
            </div>

            {/* Step 3 */}
            <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-xs mx-auto mb-1.5">
                3
              </div>
              <span className="text-xs font-bold text-slate-800 block">ML Pipeline</span>
              <span className="text-[11px] text-slate-500">Random Forest evaluation</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center text-center mt-2">
            <div className="sm:col-start-2 bg-white p-3 rounded-lg border border-slate-200 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs mx-auto mb-1.5">
                4
              </div>
              <span className="text-xs font-bold text-slate-800 block">Failure Risk %</span>
              <span className="text-[11px] text-slate-500">Probability + Threshold</span>
            </div>

            <div className="hidden sm:flex justify-center text-slate-400">
              <ArrowRight className="w-4 h-4" />
            </div>

            <div className="bg-white p-3 rounded-lg border border-emerald-300 bg-emerald-50/40 shadow-2xs">
              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-xs mx-auto mb-1.5">
                5
              </div>
              <span className="text-xs font-bold text-emerald-900 block">Human Review</span>
              <span className="text-[11px] text-emerald-700">Engineer inspects & replaces</span>
            </div>
          </div>
        </div>

        {/* Critical Distinction Alert */}
        <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-3 text-xs leading-relaxed">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <strong className="font-bold block text-sm mb-0.5">Crucial Project Fact for Viva & Classmates:</strong>
            MachineGuard AI predicts using recorded dataset features (from the UCI AI4I 2020 benchmark). It is a machine learning software prototype and decision-support system, <strong>NOT a physical wireless IoT hardware installation on a real factory floor</strong>. Be completely transparent about this with your professors!
          </div>
        </div>
      </div>

      {/* Interactive Knowledge Check Question */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          <h3 className="text-base font-bold text-slate-900">
            Interactive Check: Does a machine learning prediction guarantee that a machine will break?
          </h3>
        </div>
        <p className="text-xs text-slate-600">
          Select what you think, then check the explanation:
        </p>

        <div className="space-y-2">
          {[
            {
              id: 1,
              text: "Yes, 100%. If the model predicts a failure, the machine will certainly break down in minutes.",
              isCorrect: false,
            },
            {
              id: 2,
              text: "No. A prediction is a calibrated probability estimate of risk, not a 100% deterministic guarantee.",
              isCorrect: true,
            },
            {
              id: 3,
              text: "Yes, because machine learning algorithms always have perfect foresight once trained.",
              isCorrect: false,
            },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setQuizAnswer(option.id)}
              className={`w-full text-left p-3 rounded-lg border text-xs font-medium transition-all flex items-center justify-between ${
                quizAnswer === option.id
                  ? option.isCorrect
                    ? "border-emerald-500 bg-emerald-50 text-emerald-900 ring-1 ring-emerald-500"
                    : "border-rose-400 bg-rose-50 text-rose-900"
                  : "border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800"
              }`}
            >
              <span>{option.text}</span>
              {quizAnswer === option.id && (
                <span className="font-bold text-xs shrink-0 ml-2">
                  {option.isCorrect ? "✓ Correct!" : "✗ Try again"}
                </span>
              )}
            </button>
          ))}
        </div>

        {quizAnswer !== null && (
          <div
            className={`p-3.5 rounded-lg text-xs leading-relaxed ${
              quizAnswer === 2
                ? "bg-emerald-50 text-emerald-900 border border-emerald-200"
                : "bg-slate-100 text-slate-800 border border-slate-200"
            }`}
          >
            <strong>Why the answer is NO:</strong> Machine learning models output a <em>probability</em> (e.g. an 82% likelihood of failure) based on historical patterns of similar operating stress. Extreme operating conditions substantially increase failure risk, but chance variations, metal metallurgical quality, or brief stress relief can mean a machine survives. That is why MachineGuard AI is designed as a <strong>decision-support tool for human maintenance engineers</strong>, rather than an automatic shut-off switch.
          </div>
        )}
      </div>

      {/* Expandable Technical Details */}
      <div className="border border-slate-200 rounded-xl bg-slate-50/50 overflow-hidden">
        <button
          type="button"
          onClick={() => setShowTechnicalDetails(!showTechnicalDetails)}
          className="w-full p-4 text-left flex items-center justify-between text-xs font-bold text-slate-800 hover:bg-slate-100/70 transition-colors"
        >
          <span className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-blue-600" />
            <span>Technical Deep-Dive: Mathematical Formulation of Predictive Maintenance</span>
          </span>
          {showTechnicalDetails ? (
            <ChevronUp className="w-4 h-4 text-slate-500" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-500" />
          )}
        </button>

        {showTechnicalDetails && (
          <div className="p-4 pt-0 text-xs text-slate-700 space-y-3 border-t border-slate-200 bg-white">
            <p>
              In formal statistical learning, we frame the maintenance task as finding a mapping hypothesis h: X → [0, 1] that approximates the true joint distribution P(X, Y):
            </p>
            <div className="p-3 bg-slate-50 rounded font-mono text-[11px] border border-slate-200">
              y_pred = 1 if P(Y = 1 | X = x) ≥ τ else 0
            </div>
            <p>
              Where x in R^d is the feature telemetry vector (temperature, speed, torque, wear), Y in [0, 1] is the ground-truth failure state, and τ in [0, 1] is the classification decision threshold (which we optimize to 0.56 in Chapter 9).
            </p>
            <p>
              The objective is to minimize an asymmetric utility cost function where the penalty for a False Negative (unplanned catastrophic crash) is significantly higher than a False Positive (a routine 5-minute visual check by a technician).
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
          <li>Reactive maintenance fixes things after catastrophic failure; preventive maintenance services machines on rigid calendar intervals.</li>
          <li>Predictive maintenance uses actual operating data to estimate risk and fix components right before breakdown.</li>
          <li>MachineGuard AI produces calibrated risk estimates to advise human engineers, not absolute guarantees.</li>
          <li>The project is a trained ML prototype on a benchmark dataset, not a live factory sensor hardware network.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 2: Exploring the Dataset</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
