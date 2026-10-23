import React, { useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Flame,
  HelpCircle,
  Info,
  Layers,
  Lightbulb,
  PieChart,
  Settings,
  Sparkles,
  Zap,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter11FeatureImportanceProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter11FeatureImportance: React.FC<Chapter11FeatureImportanceProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  const [selectedFeatureIndex, setSelectedFeatureIndex] = useState<number>(0);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<"all" | "engineered" | "telemetry" | "type">("all");

  const importances = PROJECT_FACTS.featureImportances;
  const currentFeat = importances[selectedFeatureIndex];

  // Filtered importances
  const filteredList = importances.filter((item) => {
    if (activeCategoryFilter === "all") return true;
    return item.category === activeCategoryFilter;
  });

  // Calculate totals
  const engineeredTotal = Number(
    importances
      .filter((i) => i.category === "engineered")
      .reduce((sum, i) => sum + i.pct, 0)
      .toFixed(2)
  );

  const telemetryTotal = Number(
    importances
      .filter((i) => i.category === "telemetry")
      .reduce((sum, i) => sum + i.pct, 0)
      .toFixed(2)
  );

  const typeTotal = Number(
    importances
      .filter((i) => i.category === "type")
      .reduce((sum, i) => sum + i.pct, 0)
      .toFixed(2)
  );

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 11</span>
          <span>•</span>
          <span>Model Interpretability & Gini Importance</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Feature Importance: What Drives the Model's Decisions?
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          Inside the 150 Decision Trees, which machine properties carry the most weight when distinguishing healthy cutting cycles from impending catastrophes?
        </p>
      </div>

      {/* High-level Composition Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-xl border border-blue-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
              Engineered Features
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">
              3 Features
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-blue-700 font-mono">
              {engineeredTotal}%
            </span>
            <span className="text-xs text-slate-500">of total power</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Mechanical Power, Wear-Load, and Temperature Difference account for over 40% of all tree splits!
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Direct Telemetry
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
              5 Features
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-slate-800 font-mono">
              {telemetryTotal}%
            </span>
            <span className="text-xs text-slate-500">of total power</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Speed, Torque, Tool Wear, and raw temperatures provide baseline kinematic measurements.
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Product Tier Type
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
              2 Features
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-extrabold text-slate-600 font-mono">
              {typeTotal}%
            </span>
            <span className="text-xs text-slate-500">of total power</span>
          </div>
          <p className="text-[11px] text-slate-600">
            Type_M and Type_H provide minor variant context; physics parameters dominate.
          </p>
        </div>
      </div>

      {/* Interactive Horizontal Bar Chart */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <span>Gini Feature Importances (From Fitted Random Forest)</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Click any bar to view its physical meaning, formula, and why it is predictive:
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-100 text-xs font-medium">
            <button
              type="button"
              onClick={() => setActiveCategoryFilter("all")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                activeCategoryFilter === "all"
                  ? "bg-white text-slate-900 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All (10)
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryFilter("engineered")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                activeCategoryFilter === "engineered"
                  ? "bg-blue-600 text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Engineered Only
            </button>
            <button
              type="button"
              onClick={() => setActiveCategoryFilter("telemetry")}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                activeCategoryFilter === "telemetry"
                  ? "bg-slate-700 text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Telemetry Only
            </button>
          </div>
        </div>

        {/* The Bars */}
        <div className="space-y-2.5">
          {filteredList.map((item) => {
            const originalIndex = importances.findIndex((i) => i.feature === item.feature);
            const isSelected = selectedFeatureIndex === originalIndex;
            const barWidth = `${Math.round((item.pct / 22.0) * 100)}%`; // scale relative to max ~20.1%

            return (
              <div
                key={item.feature}
                onClick={() => setSelectedFeatureIndex(originalIndex)}
                className={`p-2.5 rounded-lg border cursor-pointer transition-all ${
                  isSelected
                    ? "border-blue-500 bg-blue-50/70 ring-2 ring-blue-300 shadow-2xs"
                    : "border-slate-200 bg-slate-50/50 hover:bg-slate-100/70"
                }`}
              >
                <div className="flex justify-between items-center text-xs mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-[11px] text-slate-400 w-4">
                      #{item.rank}
                    </span>
                    <span className="font-bold text-slate-900">{item.feature}</span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.2 rounded-full border ${
                        item.category === "engineered"
                          ? "bg-blue-100 text-blue-800 border-blue-200 font-bold"
                          : item.category === "type"
                          ? "bg-slate-200 text-slate-600 border-slate-300"
                          : "bg-slate-100 text-slate-700 border-slate-200"
                      }`}
                    >
                      {item.category === "engineered"
                        ? "Domain-Engineered"
                        : item.category === "type"
                        ? "Product Tier"
                        : "Raw Telemetry"}
                    </span>
                  </div>
                  <span className="font-mono font-extrabold text-xs text-slate-900">
                    {item.pct.toFixed(2)}%
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      item.category === "engineered"
                        ? "bg-blue-600"
                        : item.category === "type"
                        ? "bg-slate-400"
                        : "bg-teal-600"
                    }`}
                    style={{ width: barWidth }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Feature Detail Card */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between border-b border-slate-200 pb-2">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                Feature Rank #{currentFeat.rank} • Gini Weight: {currentFeat.importance}
              </span>
              <h3 className="text-sm font-bold text-slate-900">{currentFeat.feature}</h3>
            </div>
            <span className="text-base font-extrabold text-blue-700 font-mono">
              {currentFeat.pct.toFixed(2)}% Total Importance
            </span>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed italic">
            “{currentFeat.meaning}”
          </p>
        </div>
      </div>

      {/* Critical Correlation vs Causation Warning */}
      <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 space-y-2">
        <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-700" />
          <span>Crucial Scientific Caution: Feature Importance ≠ Physical Causation</span>
        </div>
        <p className="text-xs text-amber-900 leading-relaxed">
          Feature importance in Random Forest measures <strong>Mean Decrease in Impurity (Gini gain)</strong>. It tells us which variables the decision trees split on most frequently to classify records cleanly.
        </p>
        <p className="text-xs text-amber-900 leading-relaxed">
          It does <strong>NOT prove that rotational speed or wear-load physically causes machines to break</strong>. For example, a machine might be spinning at 2,800 rpm because an electrical controller failed, making speed a symptom rather than the root cause. Explain this distinction to your professors to show true academic maturity!
        </p>
      </div>

      {/* What You Should Understand Summary Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 space-y-3 text-blue-950">
        <div className="flex items-center gap-2 font-bold text-sm text-blue-900">
          <Lightbulb className="w-4 h-4 text-blue-600" />
          <span>What You Should Understand Before Moving Forward</span>
        </div>
        <ul className="text-xs space-y-1.5 list-disc list-inside text-blue-900/90 leading-relaxed">
          <li>Top 3 features: Rotational Speed (20.10%), Mechanical Power (19.43%), and Torque (18.14%).</li>
          <li>Domain-engineered features contribute over 40.4% of the model's total predictive discrimination.</li>
          <li>Product variants (Type_M, Type_H) contribute less than 1%, showing that physical stress matters far more than brand tier.</li>
          <li>High feature importance reflects strong correlation and predictive utility, not guaranteed physical causality.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 12: Honest Industrial Limitations</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
