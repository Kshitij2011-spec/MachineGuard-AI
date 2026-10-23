import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Flame,
  Info,
  Layers,
  Lightbulb,
  RotateCcw,
  Sliders,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter4FeatureEngineeringProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter4FeatureEngineering: React.FC<Chapter4FeatureEngineeringProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  // Live calculator inputs
  const [airTemp, setAirTemp] = useState<number>(298.1);
  const [processTemp, setProcessTemp] = useState<number>(308.6);
  const [rotationalSpeed, setRotationalSpeed] = useState<number>(1551);
  const [torque, setTorque] = useState<number>(42.8);
  const [toolWear, setToolWear] = useState<number>(25);

  // Toggle for "What changed after feature engineering"
  const [viewEngineeredImpact, setViewEngineeredImpact] = useState<boolean>(true);

  // Preset scenarios
  const applyPreset = (preset: {
    air: number;
    proc: number;
    rpm: number;
    trq: number;
    wear: number;
  }) => {
    setAirTemp(preset.air);
    setProcessTemp(preset.proc);
    setRotationalSpeed(preset.rpm);
    setTorque(preset.trq);
    setToolWear(preset.wear);
  };

  // Calculations
  const tempDiff = useMemo(() => {
    return Number((processTemp - airTemp).toFixed(2));
  }, [processTemp, airTemp]);

  const mechanicalPowerKw = useMemo(() => {
    return Number(((torque * rotationalSpeed * 2 * Math.PI) / 60000).toFixed(2));
  }, [torque, rotationalSpeed]);

  const wearLoad = useMemo(() => {
    return Number((toolWear * torque).toFixed(1));
  }, [toolWear, torque]);

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 4</span>
          <span>•</span>
          <span>Domain Intelligence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Feature Engineering Lab: Deriving Physics from Telemetry
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          <strong className="text-slate-900 font-semibold">
            “Feature engineering means creating useful new information from information we already have.”
          </strong>{" "}
          It does not install new sensors on the machine. Instead, it derives mathematical representations grounded in thermodynamics and rotational mechanics that make it vastly easier for algorithms to detect failure risk.
        </p>
      </div>

      {/* The 3 Derived Features Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Feature A */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs">
                ΔT
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                Thermodynamics
              </span>
            </div>
            <h2 className="text-sm font-bold text-slate-900">A. Temperature Difference</h2>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              T_process − T_air. Measures the thermal dissipation gradient. If the cutting chamber cannot shed heat to ambient air, heat dissipation failure (HDF) occurs.
            </p>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 text-center font-mono text-xs">
            <span className="text-slate-500 block text-[10px] font-sans">Formula:</span>
            <strong>Process [K] − Air [K]</strong>
          </div>
        </div>

        {/* Feature B */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold text-xs">
                kW
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-teal-100 text-teal-800">
                Rotational Kinematics
              </span>
            </div>
            <h2 className="text-sm font-bold text-slate-900">B. Mechanical Power</h2>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Power transferred through the spindle shaft. In physics, Power = $\tau \times \omega$. Extreme values (&lt;3 kW or &gt;9 kW) reveal stalling or electrical overload (PWF).
            </p>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 text-center font-mono text-xs">
            <span className="text-slate-500 block text-[10px] font-sans">Formula:</span>
            <strong>(Torque × RPM × 2π) / 60,000</strong>
          </div>
        </div>

        {/* Feature C */}
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
                W·L
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                Composite Abrasion
              </span>
            </div>
            <h2 className="text-sm font-bold text-slate-900">C. Wear-Load</h2>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Tool Wear $\times$ Torque. Captures the joint interaction between insert fatigue and mechanical resistance. High torque on an already micro-fractured insert causes overstrain failure (OSF).
            </p>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200 text-center font-mono text-xs">
            <span className="text-slate-500 block text-[10px] font-sans">Formula:</span>
            <strong>Tool Wear [min] × Torque [Nm]</strong>
          </div>
        </div>
      </div>

      {/* Live Interactive Feature Calculator */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="w-4 h-4 text-blue-600" />
              <span>Interactive Telemetry & Engineering Calculator</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Adjust the 5 raw operating sliders below to see the three physics features recalculate live:
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 font-medium">Presets:</span>
            <button
              type="button"
              onClick={() => applyPreset({ air: 298.1, proc: 308.6, rpm: 1551, trq: 42.8, wear: 25 })}
              className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold"
            >
              Standard
            </button>
            <button
              type="button"
              onClick={() => applyPreset({ air: 302.1, proc: 310.7, rpm: 1325, trq: 45.1, wear: 208 })}
              className="px-2 py-1 rounded bg-blue-100 hover:bg-blue-200 text-blue-800 font-semibold"
            >
              Heat Stress (HDF)
            </button>
            <button
              type="button"
              onClick={() => applyPreset({ air: 298.9, proc: 309.0, rpm: 1410, trq: 65.7, wear: 191 })}
              className="px-2 py-1 rounded bg-amber-100 hover:bg-amber-200 text-amber-800 font-semibold"
            >
              High Overstrain
            </button>
            <button
              type="button"
              onClick={() => applyPreset({ air: 298.9, proc: 309.1, rpm: 2861, trq: 4.6, wear: 143 })}
              className="px-2 py-1 rounded bg-rose-100 hover:bg-rose-200 text-rose-800 font-semibold"
            >
              High RPM Stall
            </button>
          </div>
        </div>

        {/* Sliders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
          {/* Slider 1: Air Temp */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700">Air Temperature</span>
              <span className="font-mono font-bold text-blue-700">{airTemp.toFixed(1)} K</span>
            </div>
            <input
              type="range"
              min="295.0"
              max="305.0"
              step="0.1"
              value={airTemp}
              onChange={(e) => setAirTemp(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>295.0 K</span>
              <span>Observed Factory Ambient</span>
              <span>305.0 K</span>
            </div>
          </div>

          {/* Slider 2: Process Temp */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700">Process Temperature</span>
              <span className="font-mono font-bold text-blue-700">{processTemp.toFixed(1)} K</span>
            </div>
            <input
              type="range"
              min="305.0"
              max="315.0"
              step="0.1"
              value={processTemp}
              onChange={(e) => setProcessTemp(parseFloat(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>305.0 K</span>
              <span>Cutting Chamber Zone</span>
              <span>315.0 K</span>
            </div>
          </div>

          {/* Slider 3: Rotational Speed */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700">Rotational Speed</span>
              <span className="font-mono font-bold text-teal-700">{rotationalSpeed} rpm</span>
            </div>
            <input
              type="range"
              min="1100"
              max="2900"
              step="10"
              value={rotationalSpeed}
              onChange={(e) => setRotationalSpeed(parseInt(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>1,100 rpm</span>
              <span>Spindle Kinematics</span>
              <span>2,900 rpm</span>
            </div>
          </div>

          {/* Slider 4: Torque */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700">Shaft Torque</span>
              <span className="font-mono font-bold text-amber-700">{torque.toFixed(1)} Nm</span>
            </div>
            <input
              type="range"
              min="3.0"
              max="80.0"
              step="0.5"
              value={torque}
              onChange={(e) => setTorque(parseFloat(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>3.0 Nm</span>
              <span>Cutting Resistance</span>
              <span>80.0 Nm</span>
            </div>
          </div>

          {/* Slider 5: Tool Wear */}
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-slate-700">Tool Wear Duration</span>
              <span className="font-mono font-bold text-purple-700">{toolWear} min</span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              step="1"
              value={toolWear}
              onChange={(e) => setToolWear(parseInt(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>0 min (Fresh)</span>
              <span>Insert Fatigue</span>
              <span>255 min (Max)</span>
            </div>
          </div>
        </div>

        {/* Real-time Recalculated Output Displays */}
        <div className="border border-slate-200 rounded-lg p-4 bg-slate-50 space-y-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Live Recalculated Features & Step-by-Step Formula Substitution:
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Output 1: Delta T */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 block">
                1. Temperature Difference (ΔT)
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-blue-700 font-mono">
                  {tempDiff.toFixed(2)}
                </span>
                <span className="text-xs font-bold text-slate-600 font-mono">K</span>
              </div>
              <p className="text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                = {processTemp.toFixed(1)} K − {airTemp.toFixed(1)} K
              </p>
              <div className="text-[10px] text-slate-600 mt-1">
                {tempDiff < 8.6 ? (
                  <span className="text-rose-700 font-bold">
                    ⚠️ Narrow gradient (&lt;8.6 K): High Heat Dissipation Failure (HDF) risk!
                  </span>
                ) : (
                  <span className="text-emerald-700">✓ Normal thermal gradient band.</span>
                )}
              </div>
            </div>

            {/* Output 2: Mechanical Power */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 block">
                2. Mechanical Power (kW)
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-teal-700 font-mono">
                  {mechanicalPowerKw.toFixed(2)}
                </span>
                <span className="text-xs font-bold text-slate-600 font-mono">kW</span>
              </div>
              <p className="text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                = ({torque.toFixed(1)} × {rotationalSpeed} × 2π) / 60,000
              </p>
              <div className="text-[10px] text-slate-600 mt-1">
                {mechanicalPowerKw < 3.0 || mechanicalPowerKw > 9.0 ? (
                  <span className="text-rose-700 font-bold">
                    ⚠️ Extreme power excursion (&lt;3kW or &gt;9kW): High Power Failure (PWF) risk!
                  </span>
                ) : (
                  <span className="text-emerald-700">✓ Safe rotational operating power (3–9 kW).</span>
                )}
              </div>
            </div>

            {/* Output 3: Wear-Load */}
            <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-2xs space-y-1">
              <span className="text-[11px] font-semibold text-slate-500 block">
                3. Wear-Load (Compound Stress)
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-extrabold text-amber-700 font-mono">
                  {wearLoad.toFixed(0)}
                </span>
                <span className="text-xs font-bold text-slate-600 font-mono">min·Nm</span>
              </div>
              <p className="text-[11px] font-mono text-slate-500 pt-1 border-t border-slate-100">
                = {toolWear} min × {torque.toFixed(1)} Nm
              </p>
              <div className="text-[10px] text-slate-600 mt-1">
                {wearLoad > 11000 ? (
                  <span className="text-rose-700 font-bold">
                    ⚠️ Extreme wear-load (&gt;11,000): Severe Overstrain & Insert Snapping risk!
                  </span>
                ) : (
                  <span className="text-emerald-700">✓ Within safe combined abrasive wear boundaries.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* What Changed After Feature Engineering? Impact Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>What Changed After Feature Engineering? Empirical Validation Evidence</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Toggle below to compare the measured validation results on the 1,500-sample validation set:
            </p>
          </div>

          <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-100 text-xs font-medium">
            <button
              type="button"
              onClick={() => setViewEngineeredImpact(false)}
              className={`px-3 py-1 rounded-md transition-colors ${
                !viewEngineeredImpact
                  ? "bg-white text-slate-900 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Original Features Only
            </button>
            <button
              type="button"
              onClick={() => setViewEngineeredImpact(true)}
              className={`px-3 py-1 rounded-md transition-colors ${
                viewEngineeredImpact
                  ? "bg-blue-600 text-white shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Original + Engineered Features
            </button>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">
              Validation F1-Score
            </span>
            <span
              className={`text-xl font-extrabold ${
                viewEngineeredImpact ? "text-blue-700" : "text-slate-700"
              }`}
            >
              {viewEngineeredImpact ? "0.8155" : "0.6250"}
            </span>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {viewEngineeredImpact ? "+19.05% absolute jump!" : "Baseline RF"}
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">
              Validation PR-AUC
            </span>
            <span
              className={`text-xl font-extrabold ${
                viewEngineeredImpact ? "text-teal-700" : "text-slate-700"
              }`}
            >
              {viewEngineeredImpact ? "0.8479" : "0.6639"}
            </span>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {viewEngineeredImpact ? "+18.40% area gain" : "Lower ranking quality"}
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">
              False Alarms (FP)
            </span>
            <span
              className={`text-xl font-extrabold ${
                viewEngineeredImpact ? "text-emerald-700" : "text-rose-700"
              }`}
            >
              {viewEngineeredImpact ? "10" : "26"}
            </span>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {viewEngineeredImpact ? "61.5% fewer false dispatches" : "26 false alarms"}
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">
              Validation Precision
            </span>
            <span
              className={`text-xl font-extrabold ${
                viewEngineeredImpact ? "text-blue-700" : "text-slate-700"
              }`}
            >
              {viewEngineeredImpact ? "0.8077" : "0.5738"}
            </span>
            <span className="text-[10px] text-slate-500 block mt-0.5">
              {viewEngineeredImpact ? "High technician confidence" : "Frequent false alarms"}
            </span>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
          <strong>Key Academic Takeaway:</strong> Feature engineering did not just improve one isolated metric; it simultaneously boosted failure detection (Recall) while dramatically reducing costly false alarms (Precision rose from 57.4% to 80.8%). This proves that giving machine-learning models physically grounded variables allows them to learn better decision boundaries with fewer false conclusions.
        </p>
      </div>

      {/* What You Should Understand Summary Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 space-y-3 text-blue-950">
        <div className="flex items-center gap-2 font-bold text-sm text-blue-900">
          <Lightbulb className="w-4 h-4 text-blue-600" />
          <span>What You Should Understand Before Moving Forward</span>
        </div>
        <ul className="text-xs space-y-1.5 list-disc list-inside text-blue-900/90 leading-relaxed">
          <li>Temperature Difference (Process Temp − Air Temp) identifies heat dissipation failure (HDF).</li>
          <li>Mechanical Power ($(Torque \times RPM \times 2\pi) / 60,000$ in kW) detects spindle power overloads and stalls (PWF).</li>
          <li>Wear-Load ($ToolWear \times Torque$) captures combined mechanical stress leading to overstrain (OSF).</li>
          <li>Adding these features boosted Random Forest validation F1 from 0.6250 to 0.8155 and cut false alarms by 61.5%.</li>
          <li>Feature engineering creates new derived representations from existing inputs, not new hardware sensors.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 5: How Training & Testing Work</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
