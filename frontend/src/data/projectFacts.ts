/**
 * Verified canonical facts, metrics, ablation results, and parameters
 * from the MachineGuard AI codebase and saved artifacts (metadata.json, metrics.json, report_results.json).
 */

export interface ConfusionMatrixData {
  tn: number;
  fp: number;
  fn: number;
  tp: number;
}

export interface MetricSummary {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  rocAuc?: number;
  prAuc?: number;
  confusionMatrix: ConfusionMatrixData;
}

export const PROJECT_FACTS = {
  projectName: "MachineGuard AI",
  projectTagline: "AI-Based Predictive Maintenance of Industrial Machines",
  educationalSubtitle: "From Raw Data to Intelligent Predictions",
  benchmarkDataset: "UCI Machine Learning Repository — AI4I 2020 Predictive Maintenance Dataset (ID: 601)",
  isSynthetic: true,
  dataHonestyStatement:
    "Educational prototype trained on the AI4I 2020 synthetic predictive-maintenance benchmark. Results are not validated for autonomous deployment on real industrial machinery.",

  // Dataset dimensions
  totalRecords: 10000,
  nominalRecords: 9661,
  failureRecords: 339,
  nominalRatePct: 96.61,
  failureRatePct: 3.39,

  typeDistribution: {
    L: { count: 6000, pct: 60.0, label: "Low Quality (High Volume)" },
    M: { count: 2997, pct: 29.97, label: "Medium Quality (Standard)" },
    H: { count: 1003, pct: 10.03, label: "High Quality (Heavy Duty)" },
  },

  numericFeatureRanges: {
    airTemperature: { min: 295.3, max: 304.5, mean: 300.0, std: 2.0, median: 300.1, unit: "K" },
    processTemperature: { min: 305.7, max: 313.8, mean: 310.01, std: 1.48, median: 310.1, unit: "K" },
    rotationalSpeed: { min: 1168.0, max: 2886.0, mean: 1538.78, std: 179.28, median: 1503.0, unit: "rpm" },
    torque: { min: 3.8, max: 76.6, mean: 39.99, std: 9.97, median: 40.1, unit: "Nm" },
    toolWear: { min: 0.0, max: 253.0, mean: 107.95, std: 63.65, median: 108.0, unit: "min" },
  },

  // Partition Splits (Stratified on Machine failure, random_state=42)
  splits: {
    train: { records: 7000, pct: 70, failures: 237, nominal: 6763, failureRatePct: 3.39 },
    val: { records: 1500, pct: 15, failures: 51, nominal: 1449, failureRatePct: 3.40 },
    test: { records: 1500, pct: 15, failures: 51, nominal: 1449, failureRatePct: 3.40 },
  },

  // Usable Predictors vs Excluded Columns
  columnsClassification: [
    { name: "Type", status: "input", desc: "Machine quality tier (L, M, H). Encoded via OneHotEncoder into Type_M and Type_H." },
    { name: "Air temperature [K]", status: "input", desc: "Ambient factory room temperature in Kelvin." },
    { name: "Process temperature [K]", status: "input", desc: "Chamber machining temperature in Kelvin." },
    { name: "Rotational speed [rpm]", status: "input", desc: "Kinematic spindle speed in revolutions per minute." },
    { name: "Torque [Nm]", status: "input", desc: "Cutting motor turning force in Newton-meters." },
    { name: "Tool wear [min]", status: "input", desc: "Cumulative active cutting duration in minutes." },
    { name: "Machine failure", status: "target", desc: "Ground-truth binary label (0 = Nominal, 1 = Failure) the model learns to predict." },
    { name: "UDI", status: "excluded_id", desc: "Record sequential index (1 to 10,000). Has zero physical predictive power." },
    { name: "Product ID", status: "excluded_id", desc: "Serial identifier string (e.g. M14860). Arbitrary tracking code." },
    { name: "TWF (Tool Wear Failure)", status: "excluded_leakage", desc: "Post-failure root-cause flag. Only present after tool failure has already happened." },
    { name: "HDF (Heat Dissipation Failure)", status: "excluded_leakage", desc: "Post-failure symptom flag. Severe leakage if passed during training." },
    { name: "PWF (Power Failure)", status: "excluded_leakage", desc: "Post-failure indicator for power breakdown. Target leakage." },
    { name: "OSF (Overstrain Failure)", status: "excluded_leakage", desc: "Post-failure indicator for mechanical overstrain. Target leakage." },
    { name: "RNF (Random Failure)", status: "excluded_leakage", desc: "Post-failure indicator for random failure incidents. Target leakage." },
  ],

  // Engineered Features definitions
  engineeredFeatures: [
    {
      name: "temperature_difference",
      label: "Temperature Difference",
      formula: "Process Temperature [K] − Air Temperature [K]",
      unit: "K",
      description: "Thermal dissipation gradient between machine cutting zone and ambient air. A narrow or inverted gradient indicates thermal saturation and impending heat dissipation stress (HDF).",
      example: "308.6 K − 298.1 K = 10.5 K",
    },
    {
      name: "mechanical_power_kw",
      label: "Mechanical Power",
      formula: "(Torque [Nm] × Rotational Speed [rpm] × 2π) / 60,000",
      unit: "kW",
      description: "Instantaneous rotational power transmitted to the workpiece. Extreme values (< 3.0 kW or > 9.0 kW) reflect motor stalling or catastrophic power overload (PWF).",
      example: "(42.8 Nm × 1551 rpm × 2π) / 60,000 = 6.95 kW",
    },
    {
      name: "wear_load",
      label: "Wear-Load",
      formula: "Tool Wear [min] × Torque [Nm]",
      unit: "min·Nm",
      description: "Compound mechanical-abrasive fatigue metric. High cutting torque applied to a tool that already has micro-fractures directly correlates with catastrophic insert breakage (TWF and OSF).",
      example: "140 min × 44.1 Nm = 6,174 min·Nm",
    },
  ],

  // Ablation Study Validation Results (Default threshold 0.50 on 1,500 validation records)
  ablationStudy: [
    {
      modelName: "Logistic Regression (Original)",
      algorithm: "Logistic Regression",
      engineered: false,
      accuracy: 0.8347,
      precision: 0.1365,
      recall: 0.7255,
      f1: 0.2298,
      rocAuc: 0.8749,
      prAuc: 0.3834,
      confusionMatrix: { tn: 1215, fp: 234, fn: 14, tp: 37 },
      note: "Linear baseline on 6 original telemetry features. Generates 234 false alarms.",
    },
    {
      modelName: "Logistic Regression (Engineered)",
      algorithm: "Logistic Regression",
      engineered: true,
      accuracy: 0.8640,
      precision: 0.1745,
      recall: 0.8039,
      f1: 0.2867,
      rocAuc: 0.9048,
      prAuc: 0.3562,
      confusionMatrix: { tn: 1255, fp: 194, fn: 10, tp: 41 },
      note: "Engineered features improve F1 from 0.2298 to 0.2867 (+24.8% relative), but linear model still produces too many false alarms.",
    },
    {
      modelName: "Random Forest (Original)",
      algorithm: "Random Forest",
      engineered: false,
      accuracy: 0.9720,
      precision: 0.5738,
      recall: 0.6863,
      f1: 0.6250,
      rocAuc: 0.9731,
      prAuc: 0.6639,
      confusionMatrix: { tn: 1423, fp: 26, fn: 16, tp: 35 },
      note: "Ensemble of 150 trees learns nonlinear boundaries effectively, achieving F1 of 0.6250 without engineered features.",
    },
    {
      modelName: "Random Forest (Engineered)",
      algorithm: "Random Forest",
      engineered: true,
      accuracy: 0.9873,
      precision: 0.8077,
      recall: 0.8235,
      f1: 0.8155,
      rocAuc: 0.9782,
      prAuc: 0.8479,
      confusionMatrix: { tn: 1439, fp: 10, fn: 9, tp: 42 },
      note: "Combining Random Forest with engineered features produces massive F1 jump from 0.6250 to 0.8155 (+19.05% absolute gain), slashing false alarms by 61.5%!",
    },
  ],

  // 5-Fold Stratified Cross-Validation on the 7,000 Training Samples
  crossValidation: {
    folds: 5,
    partition: "7,000 training records strictly (validation and test sets kept isolated)",
    scoring: "f1_macro (evaluates both minority failure and nominal classes)",
    logReg: {
      foldScores: [0.5992, 0.5800, 0.6010, 0.6106, 0.5951],
      mean: 0.5972,
      std: 0.0100,
    },
    randomForest: {
      foldScores: [0.8898, 0.8876, 0.9067, 0.8691, 0.9199],
      mean: 0.8946,
      std: 0.0174,
    },
  },

  // Threshold Tuning on the 1,500 Validation Records
  thresholdTuning: {
    default: {
      threshold: 0.50,
      accuracy: 0.9873,
      precision: 0.8077,
      recall: 0.8235,
      f1: 0.8155,
      rocAuc: 0.9782,
      prAuc: 0.8479,
      confusionMatrix: { tn: 1439, fp: 10, fn: 9, tp: 42 },
    },
    tuned: {
      threshold: 0.56,
      accuracy: 0.9893,
      precision: 0.8723,
      recall: 0.8039,
      f1: 0.8367,
      rocAuc: 0.9782,
      prAuc: 0.8479,
      confusionMatrix: { tn: 1443, fp: 6, fn: 10, tp: 41 },
    },
    whyTuned:
      "Tuning the decision threshold to 0.56 reduced false alarms from 10 to 6 (a 40% reduction in false positives) while retaining 80.39% failure recall and achieving a peak validation F1-score of 0.8367.",
  },

  // Final Test Set Evaluation (1,500 untouched test records, 51 true failures)
  finalTestMetrics: {
    atDefaultThreshold: {
      threshold: 0.50,
      accuracy: 0.9853,
      precision: 0.7636,
      recall: 0.8235,
      f1: 0.7925,
      rocAuc: 0.9876,
      prAuc: 0.8905,
      confusionMatrix: { tn: 1436, fp: 13, fn: 9, tp: 42 },
    },
    atTunedThreshold: {
      threshold: 0.56,
      accuracy: 0.9880,
      precision: 0.8235,
      recall: 0.8235,
      f1: 0.8235,
      rocAuc: 0.9876,
      prAuc: 0.8905,
      confusionMatrix: { tn: 1440, fp: 9, fn: 9, tp: 42 },
    },
  },

  // Majority Class Baseline on Test Set
  baselineMetrics: {
    modelName: "Majority Class Baseline (DummyClassifier)",
    strategy: "most_frequent (predicts Normal for every sample)",
    accuracy: 0.9660,
    precision: 0.0,
    recall: 0.0,
    f1: 0.0,
    rocAuc: 0.5000,
    prAuc: 0.0340,
    confusionMatrix: { tn: 1449, fp: 0, fn: 51, tp: 0 },
    lesson:
      "A model that always predicts 'Normal' achieves 96.60% accuracy because 96.6% of records are normal. Yet it catches 0 out of 51 failures (0.0% recall). This proves why accuracy is a dangerous metric for safety-critical maintenance.",
  },

  // Feature Importances (Gini importance from Random Forest)
  featureImportances: [
    { rank: 1, feature: "Rotational speed [rpm]", importance: 0.2010, pct: 20.10, category: "telemetry", meaning: "Kinematic spindle velocity: primary factor in power and cutting speed." },
    { rank: 2, feature: "mechanical_power_kw", importance: 0.1943, pct: 19.43, category: "engineered", meaning: "Engineered mechanical power: catches motor overloads and spindle stalls." },
    { rank: 3, feature: "Torque [Nm]", importance: 0.1814, pct: 18.14, category: "telemetry", meaning: "Spindle motor shaft resistance: primary indicator of mechanical stress." },
    { rank: 4, feature: "Tool wear [min]", importance: 0.1412, pct: 14.12, category: "telemetry", meaning: "Cumulative cutting insert operating duration and edge degradation." },
    { rank: 5, feature: "wear_load", importance: 0.1159, pct: 11.59, category: "engineered", meaning: "Engineered interaction: tool wear multiplied by shaft torque." },
    { rank: 6, feature: "temperature_difference", importance: 0.0938, pct: 9.38, category: "engineered", meaning: "Engineered temperature gradient: process minus ambient air." },
    { rank: 7, feature: "Air temperature [K]", importance: 0.0405, pct: 4.05, category: "telemetry", meaning: "Ambient shop floor environmental temperature." },
    { rank: 8, feature: "Process temperature [K]", importance: 0.0245, pct: 2.45, category: "telemetry", meaning: "Internal chamber cutting zone temperature." },
    { rank: 9, feature: "Type_M", importance: 0.0051, pct: 0.51, category: "type", meaning: "Medium-quality product tier indicator." },
    { rank: 10, feature: "Type_H", importance: 0.0023, pct: 0.23, category: "type", meaning: "High-quality product tier indicator." },
  ],

  // Model Hyperparameters
  modelHyperparameters: {
    algorithm: "RandomForestClassifier",
    nEstimators: 150,
    maxDepth: 12,
    classWeight: "balanced",
    randomState: 42,
    criterion: "gini",
    nJobs: -1,
    preprocessor: "ColumnTransformer with OneHotEncoder(drop='first') on Type and StandardScaler() on 5 numeric + 3 engineered features",
  },
};
