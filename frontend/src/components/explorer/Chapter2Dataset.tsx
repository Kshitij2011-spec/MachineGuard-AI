import React, { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BarChart,
  CheckCircle,
  Database,
  Filter,
  HelpCircle,
  Info,
  Layers,
  Lightbulb,
  Search,
  Sliders,
  Table as TableIcon,
  X,
  XCircle,
} from "lucide-react";
import { DATASET_SAMPLES, DatasetRecord } from "../../data/datasetSamples";
import { PROJECT_FACTS } from "../../data/projectFacts";

interface Chapter2DatasetProps {
  isTechnicalMode: boolean;
  onNext: () => void;
}

export const Chapter2Dataset: React.FC<Chapter2DatasetProps> = ({
  isTechnicalMode,
  onNext,
}) => {
  // Filter & Search states
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"all" | "normal" | "failure">("all");
  const [typeFilter, setTypeFilter] = useState<"all" | "L" | "M" | "H">("all");
  const [selectedRecord, setSelectedRecord] = useState<DatasetRecord | null>(
    DATASET_SAMPLES[10] // default to PWF sample
  );

  // Class distribution toggle (counts vs percentages)
  const [showPercentages, setShowPercentages] = useState<boolean>(false);

  // Accuracy Paradox interactive simulator state
  const [ranParadoxSim, setRanParadoxSim] = useState<boolean>(false);

  // Filtered rows
  const filteredSamples = DATASET_SAMPLES.filter((row) => {
    const matchesSearch =
      searchTerm === "" ||
      row.productId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.udi.toString().includes(searchTerm) ||
      (row.failureType && row.failureType.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "normal" && row.machineFailure === 0) ||
      (statusFilter === "failure" && row.machineFailure === 1);

    const matchesType = typeFilter === "all" || row.type === typeFilter;

    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-8 max-w-4xl mx-auto py-2">
      {/* Chapter Title Badge */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200 mb-2">
          <span>Chapter 2</span>
          <span>•</span>
          <span>The Raw Evidence</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Exploring the Dataset: 10,000 Machine Cycles
        </h1>
        <p className="mt-2 text-base text-slate-600 leading-relaxed">
          Before writing any code or training an algorithm, a machine-learning engineer must intimately understand the data. Where does it come from, what does each row measure, and what traps exist in the raw numbers?
        </p>
      </div>

      {/* Dataset Intuition Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
            What is a Dataset?
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            A digital table of recorded history, like a factory's electronic maintenance logbook containing <strong>10,000 distinct operational events</strong>.
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
            What is a Single Row?
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            One complete <strong>machining cycle</strong> of an industrial cutting machine, with all sensor readings frozen at that specific snapshot in time.
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
            What is a Column?
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            One <strong>property or measurement</strong> of the machine (e.g. ambient temperature, turning force, spindle speed, or tool cutting wear).
          </p>
        </div>
      </div>

      {/* Class Imbalance Visualizer */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Database className="w-4 h-4 text-blue-600" />
              <span>Class Distribution: The 96.6% vs 3.4% Severe Imbalance</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Target variable: <code className="font-mono bg-slate-100 px-1 py-0.5 rounded text-blue-700 font-semibold">Machine failure</code> (0 = Normal, 1 = Failed).
            </p>
          </div>

          {/* Toggle between Counts and Percentages */}
          <div className="flex items-center rounded-lg border border-slate-200 p-0.5 bg-slate-100 text-xs font-medium">
            <button
              type="button"
              onClick={() => setShowPercentages(false)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                !showPercentages
                  ? "bg-white text-slate-900 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Show Counts
            </button>
            <button
              type="button"
              onClick={() => setShowPercentages(true)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                showPercentages
                  ? "bg-white text-slate-900 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Show Percentages
            </button>
          </div>
        </div>

        {/* Visual Bar of 10,000 Records */}
        <div className="space-y-2">
          <div className="h-7 w-full bg-slate-100 rounded-lg overflow-hidden flex border border-slate-200 shadow-inner">
            <div
              className="bg-emerald-500 h-full flex items-center justify-center text-white text-[11px] font-bold transition-all duration-300"
              style={{ width: "96.61%" }}
              title="9,661 Normal Records (96.61%)"
            >
              {showPercentages ? "96.61% Normal Operation" : "9,661 Normal Cycles"}
            </div>
            <div
              className="bg-rose-500 h-full flex items-center justify-center text-white text-[10px] font-bold transition-all duration-300"
              style={{ width: "3.39%" }}
              title="339 Failures (3.39%)"
            >
              {showPercentages ? "3.4%" : "339"}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-emerald-500" />
              <span>
                <strong>Normal (0):</strong> {showPercentages ? "96.61%" : "9,661 records"}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-rose-500" />
              <span>
                <strong>Machine Failures (1):</strong> {showPercentages ? "3.39%" : "339 records"}
              </span>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-200">
          <strong>Why is this severe imbalance normal in factories?</strong> Because machines are built to run reliably. If a machine failed 50% of the time, the factory would go bankrupt! But this rare-event reality creates a dangerous machine-learning trap called the <strong>Accuracy Paradox</strong>.
        </p>
      </div>

      {/* The Accuracy Paradox Discovery Simulator */}
      <div className="bg-amber-50/60 rounded-xl border border-amber-200 p-6 shadow-xs space-y-4 text-amber-950">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-800 block mb-1">
              Interactive Thought Experiment
            </span>
            <h3 className="text-base font-bold text-amber-950">
              The Accuracy Paradox: Why a “Dumb” Model Looks 96.6% Accurate
            </h3>
            <p className="text-xs text-amber-900 mt-1">
              Suppose a lazy engineer writes a baseline program that ignores all sensor inputs and simply screams: <em>“The machine is completely normal!”</em> for every single record.
            </p>
          </div>
        </div>

        {!ranParadoxSim ? (
          <button
            type="button"
            onClick={() => setRanParadoxSim(true)}
            className="px-4 py-2 bg-amber-600 text-white rounded-lg text-xs font-bold hover:bg-amber-700 transition-colors shadow-xs"
          >
            Simulate the “Always Normal” Baseline Model
          </button>
        ) : (
          <div className="bg-white p-4 rounded-lg border border-amber-200 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Measured Accuracy
                </span>
                <span className="text-lg font-extrabold text-emerald-600">96.60%</span>
                <span className="text-[10px] text-slate-500 block">Looks amazing on paper!</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Failure Recall
                </span>
                <span className="text-lg font-extrabold text-rose-600">0.00%</span>
                <span className="text-[10px] text-rose-600 block">Caught 0 of 51 test failures!</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  Failure Precision
                </span>
                <span className="text-lg font-extrabold text-rose-600">0.00%</span>
                <span className="text-[10px] text-slate-500 block">Never predicted failure</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded border border-slate-200">
                <span className="text-[10px] text-slate-500 uppercase font-bold block">
                  F1-Score
                </span>
                <span className="text-lg font-extrabold text-rose-600">0.0000</span>
                <span className="text-[10px] text-slate-500 block">Total operational failure</span>
              </div>
            </div>

            <p className="text-xs text-slate-700 leading-relaxed">
              <strong>The Lesson:</strong> The majority-class baseline achieves <strong>96.60% accuracy</strong> without knowing a single thing about physics or machinery. If you only look at accuracy, you would think this model is a genius, when in reality it will let every single factory machine break down! That is why in MachineGuard AI, we judge models by <strong>Precision, Recall, F1-Score, and PR-AUC</strong> (explored in Chapter 8).
            </p>
          </div>
        )}
      </div>

      {/* Feature Glossary Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Feature Glossary: The 6 Usable Machine Telemetry Predictors
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            These are the 6 original physical signals passed into MachineGuard AI before feature engineering:
          </p>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Feature Name</th>
                <th className="py-2.5 px-2">Unit</th>
                <th className="py-2.5 px-2">Observed Range</th>
                <th className="py-2.5 px-3">Beginner Intuition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Machine Type</td>
                <td className="py-2.5 px-2 font-mono">L / M / H</td>
                <td className="py-2.5 px-2">L: 60%, M: 30%, H: 10%</td>
                <td className="py-2.5 px-3">Quality tier (L=Low quality/high volume, M=Medium, H=Heavy duty/premium).</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Air Temperature</td>
                <td className="py-2.5 px-2 font-mono">K (Kelvin)</td>
                <td className="py-2.5 px-2">295.3 – 304.5 K (≈22–31 °C)</td>
                <td className="py-2.5 px-3">Ambient temperature of the factory room air surrounding the machine.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Process Temperature</td>
                <td className="py-2.5 px-2 font-mono">K (Kelvin)</td>
                <td className="py-2.5 px-2">305.7 – 313.8 K (≈32–41 °C)</td>
                <td className="py-2.5 px-3">Chamber temperature inside the cutting zone generated by friction and motor work.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Rotational Speed</td>
                <td className="py-2.5 px-2 font-mono">rpm</td>
                <td className="py-2.5 px-2">1,168 – 2,886 rpm</td>
                <td className="py-2.5 px-3">How fast the cutting spindle rotates in revolutions per minute.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Torque</td>
                <td className="py-2.5 px-2 font-mono">Nm (Newton-meters)</td>
                <td className="py-2.5 px-2">3.8 – 76.6 Nm</td>
                <td className="py-2.5 px-3">Rotational twisting resistance exerted on the motor shaft during machining.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Tool Wear</td>
                <td className="py-2.5 px-2 font-mono">min</td>
                <td className="py-2.5 px-2">0 – 253 minutes</td>
                <td className="py-2.5 px-3">Cumulative active cutting duration before the cutting insert is swapped.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Authentic Dataset Explorer Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <TableIcon className="w-4 h-4 text-blue-600" />
              <span>Authentic Dataset Row Explorer</span>
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Inspect genuine sample records extracted directly from the UCI AI4I 2020 CSV. Click any row to view its complete telemetry breakdown.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search UDI or Product ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1 text-xs rounded-md border border-slate-300 focus:outline-hidden focus:ring-1 focus:ring-blue-500 w-44"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="text-xs rounded-md border border-slate-300 px-2.5 py-1 text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All States</option>
              <option value="normal">Normal Only (0)</option>
              <option value="failure">Failures Only (1)</option>
            </select>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as any)}
              className="text-xs rounded-md border border-slate-300 px-2.5 py-1 text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="L">Type L Only</option>
              <option value="M">Type M Only</option>
              <option value="H">Type H Only</option>
            </select>
          </div>
        </div>

        {/* The Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg max-h-80">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200 sticky top-0 z-10 shadow-2xs">
              <tr>
                <th className="py-2 px-2.5">UDI</th>
                <th className="py-2 px-2.5">Product ID</th>
                <th className="py-2 px-2">Type</th>
                <th className="py-2 px-2">Air [K]</th>
                <th className="py-2 px-2">Proc [K]</th>
                <th className="py-2 px-2">RPM</th>
                <th className="py-2 px-2">Torque [Nm]</th>
                <th className="py-2 px-2">Wear [min]</th>
                <th className="py-2 px-2.5 text-center">Failure?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {filteredSamples.map((row) => {
                const isSelected = selectedRecord?.udi === row.udi;
                const isFail = row.machineFailure === 1;

                return (
                  <tr
                    key={row.udi}
                    onClick={() => setSelectedRecord(row)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-blue-50/90 font-semibold text-blue-950"
                        : isFail
                        ? "bg-rose-50/40 hover:bg-rose-50"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <td className="py-2 px-2.5">{row.udi}</td>
                    <td className="py-2 px-2.5 text-slate-800">{row.productId}</td>
                    <td className="py-2 px-2">{row.type}</td>
                    <td className="py-2 px-2">{row.airTemp.toFixed(1)}</td>
                    <td className="py-2 px-2">{row.processTemp.toFixed(1)}</td>
                    <td className="py-2 px-2">{row.rotationalSpeed}</td>
                    <td className="py-2 px-2">{row.torque.toFixed(1)}</td>
                    <td className="py-2 px-2">{row.toolWear}</td>
                    <td className="py-2 px-2.5 text-center font-sans">
                      {isFail ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700 border border-rose-200">
                          1 (Failure)
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700">
                          0 (Normal)
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Selected Row Inspector Card */}
        {selectedRecord && (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
                <span>Inspecting Record UDI #{selectedRecord.udi} ({selectedRecord.productId})</span>
                {selectedRecord.machineFailure === 1 ? (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-200">
                    Actual Failure
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Normal Operation
                  </span>
                )}
              </span>
              {selectedRecord.failureType && (
                <span className="text-xs font-bold text-rose-700">
                  Mode: {selectedRecord.failureType}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-700 italic">
              “{selectedRecord.note}”
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono bg-white p-3 rounded border border-slate-200">
              <div>
                <span className="text-slate-500 font-sans block text-[10px]">ΔT (Gradient)</span>
                <strong>{(selectedRecord.processTemp - selectedRecord.airTemp).toFixed(1)} K</strong>
              </div>
              <div>
                <span className="text-slate-500 font-sans block text-[10px]">Mech. Power</span>
                <strong>
                  {((selectedRecord.torque * selectedRecord.rotationalSpeed * 2 * Math.PI) / 60000).toFixed(2)} kW
                </strong>
              </div>
              <div>
                <span className="text-slate-500 font-sans block text-[10px]">Wear-Load</span>
                <strong>{(selectedRecord.toolWear * selectedRecord.torque).toFixed(0)} min·Nm</strong>
              </div>
              <div>
                <span className="text-slate-500 font-sans block text-[10px]">Target Label</span>
                <strong className={selectedRecord.machineFailure === 1 ? "text-rose-600" : "text-emerald-600"}>
                  Machine failure = {selectedRecord.machineFailure}
                </strong>
              </div>
            </div>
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
          <li>The dataset has 10,000 records: 9,661 normal (96.61%) and 339 failure (3.39%).</li>
          <li>Each row represents one CNC machine cutting cycle snapshot; columns represent properties.</li>
          <li>A model that predicts 'Normal' for everything gets 96.6% accuracy but catches zero failures (Accuracy Paradox).</li>
          <li>We only use 6 legitimate operational telemetry predictors; we cannot use columns that leak future information.</li>
        </ul>
      </div>

      {/* Next Chapter Button */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold text-xs hover:bg-blue-700 transition-all shadow-xs"
        >
          <span>Continue to Chapter 3: Preprocessing & Data Leakage</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
