export interface VivaQuestion {
  id: number;
  category:
    | "Problem & Overview"
    | "Dataset & Leakage"
    | "Feature Engineering"
    | "Splitting & Validation"
    | "Algorithms & Models"
    | "Metrics & Thresholds"
    | "Architecture & Limitations";
  question: string;
  simpleAnswer: string;
  technicalAnswer: string;
  examinerFollowUp: string;
}

export const VIVA_QUESTIONS: VivaQuestion[] = [
  {
    id: 1,
    category: "Problem & Overview",
    question: "What exact real-world problem does MachineGuard AI solve?",
    simpleAnswer:
      "In manufacturing factories, computer-controlled cutting machines can break down without warning. Fixing them after they break (reactive) halts production and costs thousands of dollars per hour. Servicing them on a fixed calendar schedule (preventive) often replaces perfectly good parts early or misses sudden stress. MachineGuard AI estimates failure risk from actual operating data (temperature, speed, torque, wear) so maintenance teams can act before a breakdown occurs.",
    technicalAnswer:
      "MachineGuard AI frames predictive maintenance as an imbalanced binary classification and calibrated probability estimation problem on CNC milling machines. Using six continuous and categorical telemetry variables, it estimates P(Machine failure = 1 | x) and flags high-risk operating conditions using an empirically tuned decision threshold.",
    examinerFollowUp: "Is MachineGuard AI an autonomous shut-off controller or an advisory system? (Answer: An advisory decision-support prototype. It generates risk alerts for human maintenance engineers, not automatic power cutoff.)",
  },
  {
    id: 2,
    category: "Problem & Overview",
    question: "What is the difference between reactive, preventive, and predictive maintenance?",
    simpleAnswer:
      "Reactive maintenance is 'fix it when it breaks' (run-to-failure). Preventive maintenance is 'service it on a regular schedule' (like changing car oil every 6 months regardless of wear). Predictive maintenance is 'service it based on real-time condition signals' before damage occurs.",
    technicalAnswer:
      "Reactive maintenance incurs high downtime and secondary catastrophic damage. Preventive maintenance relies on mean-time-between-failures (MTBF) and introduces unnecessary maintenance costs. Predictive maintenance monitors asset state telemetry (thermodynamics, kinematic rotational speed, shaft torque, abrasive tool wear) to optimize maintenance intervals dynamically.",
    examinerFollowUp: "Why does preventive maintenance fail under extreme load? (Answer: Because calendar intervals do not account for transient mechanical overload, tool friction spikes, or abnormal ambient thermal conditions.)",
  },
  {
    id: 3,
    category: "Dataset & Leakage",
    question: "What dataset was used, and what does one row in the dataset represent?",
    simpleAnswer:
      "We used the AI4I 2020 Predictive Maintenance Dataset from the UCI Machine Learning Repository. It contains 10,000 records. Each row represents one complete machining cycle of a computer numerical control (CNC) milling machine.",
    technicalAnswer:
      "The benchmark is UCI Dataset ID 601, synthesized by Matzka (2020) to reflect real CNC milling telemetry. It contains 10,000 synthetic records with 14 attributes: 2 identifiers (UDI, Product ID), 1 product variant (Type L/M/H), 5 continuous telemetry measurements, 1 binary target label (Machine failure), and 5 diagnostic failure-mode symptom indicators (TWF, HDF, PWF, OSF, RNF).",
    examinerFollowUp: "Is the dataset real factory sensor data or synthetic? (Answer: It is a synthetic benchmark dataset modeled on physical milling tool dynamics.)",
  },
  {
    id: 4,
    category: "Dataset & Leakage",
    question: "Why is the dataset class distribution considered severely imbalanced?",
    simpleAnswer:
      "Out of 10,000 records, 9,661 are normal (96.61%) and only 339 are machine failures (3.39%). In real factories, machines function normally the vast majority of the time, so failures are rare events.",
    technicalAnswer:
      "The dataset exhibits a 28.5:1 nominal-to-failure imbalance ratio (3.39% positive class incidence). Severe class imbalance presents major training and evaluation challenges, because standard cross-entropy and accuracy metrics will favor the majority class unless handled through balanced class weights, stratified sampling, and PR-AUC/F1 optimization.",
    examinerFollowUp: "How did you address this during model training? (Answer: We set class_weight='balanced' in Logistic Regression and Random Forest, and used stratified splits to maintain class ratios across partitions.)",
  },
  {
    id: 5,
    category: "Dataset & Leakage",
    question: "What is data leakage, and which columns did you exclude to prevent it?",
    simpleAnswer:
      "Data leakage happens when a model is given information during training that it wouldn't have in the real world before a failure happens. It is like giving a student the exam answer key before the test. We strictly excluded UDI, Product ID, Machine failure, and the five failure-mode flags: TWF, HDF, PWF, OSF, and RNF.",
    technicalAnswer:
      "Target leakage occurs when training features contain direct information about the target variable that is inaccessible at inference time. The five failure indicators (TWF, HDF, PWF, OSF, RNF) are post-hoc root-cause codes determined after a failure has already occurred. If included, the model would trivially predict failure with near-100% artificial accuracy. UDI and Product ID are non-physical identifiers that could lead to index overfitting.",
    examinerFollowUp: "What happens if an engineer includes TWF as a feature? (Answer: The model learns the trivial shortcut 'if TWF == 1 then failure = 1', achieving deceptive 99.9% test accuracy while being completely useless for predicting future unknown failures.)",
  },
  {
    id: 6,
    category: "Feature Engineering",
    question: "What is feature engineering, and what three features did you derive?",
    simpleAnswer:
      "Feature engineering means taking existing raw numbers and combining them into useful new signals using knowledge of physics. We derived: (1) Temperature Difference, (2) Mechanical Power in kilowatts, and (3) Wear-Load.",
    technicalAnswer:
      "Feature engineering transforms raw input space into physically informative representation manifolds. We engineered three domain-specific variables: (1) temperature_difference = Process temp - Air temp (K), (2) mechanical_power_kw = (Torque * RPM * 2*pi) / 60,000 (kW), and (3) wear_load = Tool wear * Torque (min*Nm).",
    examinerFollowUp: "Did feature engineering add new physical sensors to the machine? (Answer: No. It derived new mathematical relationships from existing telemetry measurements.)",
  },
  {
    id: 7,
    category: "Feature Engineering",
    question: "What is the physical meaning of the Temperature Difference feature?",
    simpleAnswer:
      "It subtracts the factory room air temperature from the machine's cutting chamber temperature. If the difference is very small, the machine cannot get rid of heat (heat dissipation failure). If it is very large, excessive friction is occurring.",
    technicalAnswer:
      "Delta T = T_process - T_air represents the thermal conduction gradient across the tool-workpiece interface. In thermodynamics, heat dissipation rate is directly proportional to temperature gradient (Fourier's Law / Newton's Law of Cooling). Gradients below 8.6 K at low spindle rotational speeds prevent sufficient convection, causing heat dissipation failure (HDF).",
    examinerFollowUp: "What unit is Temperature Difference expressed in? (Answer: Kelvin [K]. Since it is a temperature difference, 1 K difference equals 1 degree Celsius difference.)",
  },
  {
    id: 8,
    category: "Feature Engineering",
    question: "How is Mechanical Power calculated, and why is it important?",
    simpleAnswer:
      "Formula: Power (kW) = (Torque in Nm × RPM × 2π) / 60,000. It measures the actual horsepower or mechanical energy flowing through the spindle motor. If power drops too low (< 3 kW) or spikes too high (> 9 kW), the motor is either stalling or severely overloaded.",
    technicalAnswer:
      "Mechanical rotational power P = tau * omega, where tau is torque in Newton-meters and angular velocity omega = 2*pi*N / 60 (rad/s). Dividing by 1,000 yields kilowatts: P_kW = (Torque * RPM * 2*pi) / 60,000. In the AI4I benchmark, power outside the 3,500 W to 9,000 W operational envelope characterizes electrical and mechanical power failure (PWF).",
    examinerFollowUp: "Where does the 60,000 divisor come from? (Answer: 60 seconds per minute to convert RPM to RPS, multiplied by 1,000 to convert Watts to kilowatts: 60 * 1,000 = 60,000.)",
  },
  {
    id: 9,
    category: "Feature Engineering",
    question: "What is Wear-Load, and why is it not just tool wear alone?",
    simpleAnswer:
      "Wear-Load is Tool Wear multiplied by Torque. A worn tool cutting gently through soft material might survive for hours, but that same worn tool subjected to heavy turning force (torque) will immediately snap.",
    technicalAnswer:
      "Wear-Load = Tool wear [min] * Torque [Nm]. In fracture mechanics, stress intensity at micro-crack tips scales with both existing flaw length (accumulated tool wear) and applied tensile/shear stress (cutting torque). This non-linear interaction directly captures overstrain failure (OSF) and catastrophic tool wear breakdown (TWF).",
    examinerFollowUp: "Is Wear-Load an official SI physics unit? (Answer: No, it is an empirical compound interaction index with units min*Nm, designed to model joint mechanical-abrasive stress.)",
  },
  {
    id: 10,
    category: "Splitting & Validation",
    question: "How was the dataset partitioned, and what percentages were used?",
    simpleAnswer:
      "We split the 10,000 records into three parts: 70% Training (7,000 records), 15% Validation (1,500 records), and 15% Testing (1,500 records).",
    technicalAnswer:
      "We executed a two-stage stratified split using scikit-learn's train_test_split with random_state=42. First, 70% train (7,000 samples, 237 failures) and 30% temporary. Second, the 30% temp was split 50/50 into 15% validation (1,500 samples, 51 failures) and 15% held-out test (1,500 samples, 51 failures).",
    examinerFollowUp: "Why did you use three partitions instead of just train and test? (Answer: To prevent test set leakage. Validation was used for model comparison and threshold tuning; the test set was evaluated strictly once at the end.)",
  },
  {
    id: 11,
    category: "Splitting & Validation",
    question: "What does stratified splitting mean and why was it mandatory here?",
    simpleAnswer:
      "Stratified splitting means making sure every slice of the data has the exact same proportion of failures as the whole dataset (~3.39%). If we split randomly without stratification, the test set could accidentally get too few failures to measure accurately.",
    technicalAnswer:
      "Stratification enforces equal class proportions in train, validation, and test partitions: y_train, y_val, and y_test all contain exactly ~3.40% failure records (237/7000, 51/1500, 51/1500). Without stratification in rare-event regimes, sampling variance could cause validation or test subsets to contain unrepresentative failure distributions.",
    examinerFollowUp: "Did you fit the StandardScaler on all 10,000 rows? (Answer: Absolutely not. The StandardScaler was fitted strictly on the 7,000 training records to prevent data snooping/distributional leakage.)",
  },
  {
    id: 12,
    category: "Algorithms & Models",
    question: "How does Logistic Regression work, and why was it included?",
    simpleAnswer:
      "Logistic Regression takes input numbers, multiplies each by a learned weight, adds them up, and converts the result into a probability between 0% and 100% using an S-shaped curve (sigmoid). We included it as a fast, interpretable linear baseline to compare against.",
    technicalAnswer:
      "Logistic Regression models log-odds as a linear combination of features: logit(p) = w^T x + b. Applying the sigmoid function sigma(z) = 1 / (1 + e^-z) outputs the posterior class probability P(y=1|x). In MachineGuard AI, it served as the linear ablation benchmark with L2 regularization and class_weight='balanced'.",
    examinerFollowUp: "Why was Logistic Regression insufficient as our primary model? (Answer: Because tool failure mechanisms depend on complex non-linear feature interactions that linear boundaries cannot separate.)",
  },
  {
    id: 13,
    category: "Algorithms & Models",
    question: "What is a Decision Tree, and how does it split data?",
    simpleAnswer:
      "A Decision Tree makes predictions by asking a sequence of Yes/No questions (e.g. 'Is torque > 60 Nm?'). It chooses the question that best separates normal machines from failing machines using a metric called Gini impurity.",
    technicalAnswer:
      "A Decision Tree recursively partitions feature space using axis-aligned orthogonal hyperplanes. At each candidate split, it calculates Gini impurity: Gini = 1 - sum(p_i^2). The algorithm selects the feature and threshold that maximizes Gini gain (impurity reduction) until stopping conditions (such as max_depth=12) are reached.",
    examinerFollowUp: "What is the main weakness of a single decision tree? (Answer: High variance and susceptibility to overfitting on noisy training data.)",
  },
  {
    id: 14,
    category: "Algorithms & Models",
    question: "What is a Random Forest, and why is it called an ensemble?",
    simpleAnswer:
      "A Random Forest builds an entire 'forest' of 150 different decision trees. Each tree is trained on a random sample of data and considers random subsets of features. When making a prediction, all 150 trees vote, and the average vote determines the final probability.",
    technicalAnswer:
      "Random Forest is a bagging (bootstrap aggregating) ensemble of decision trees. It reduces variance without increasing bias by averaging independent, decorrelated trees: Var_ensemble = rho * sigma^2 + (1 - rho)/B * sigma^2, where B=150 estimators and rho is reduced via random feature subspace sampling at each node split.",
    examinerFollowUp: "How many trees are in our trained model? (Answer: Exactly 150 trees, with max_depth=12 and class_weight='balanced'.)",
  },
  {
    id: 15,
    category: "Algorithms & Models",
    question: "Why did we select Random Forest over Logistic Regression?",
    simpleAnswer:
      "Because Random Forest outperformed Logistic Regression by a huge margin! On the validation set, Logistic Regression achieved an F1-score of only 0.2867 and generated 194 false alarms, whereas Random Forest with engineered features achieved an F1-score of 0.8155 with only 10 false alarms.",
    technicalAnswer:
      "The empirical ablation study demonstrated that Random Forest captures high-order non-linear interactions across rotational speed, thermal difference, and wear-load that linear hyperplanes cannot model. Random Forest achieved a validation F1 of 0.8155 vs. 0.2867 for Logistic Regression (+184% relative improvement) and PR-AUC of 0.8479 vs. 0.3562.",
    examinerFollowUp: "Did 5-fold cross-validation confirm this advantage? (Answer: Yes. 5-fold cross-validation on the training set yielded a mean macro-F1 of 0.8946 for Random Forest vs. 0.5972 for Logistic Regression.)",
  },
  {
    id: 16,
    category: "Metrics & Thresholds",
    question: "Why is accuracy misleading in predictive maintenance?",
    simpleAnswer:
      "Because 96.61% of our dataset records are normal machines! A completely useless model that always predicts 'Normal' for every single machine would achieve 96.60% accuracy, while missing 100% of catastrophic failures. Accuracy hides total failure to detect rare hazards.",
    technicalAnswer:
      "In severely imbalanced classes (3.39% prevalence), accuracy reflects majority-class prior probability rather than discriminative power. The Majority Class Baseline achieved 96.60% accuracy on our test set with 0.00% precision, 0.00% recall, and 0.00% F1-score (detecting 0 of 51 failures).",
    examinerFollowUp: "What metrics should be prioritized instead of accuracy? (Answer: Precision, Recall, F1-score, and Precision-Recall AUC [PR-AUC].)",
  },
  {
    id: 17,
    category: "Metrics & Thresholds",
    question: "What is Precision and what is Recall in this project?",
    simpleAnswer:
      "Precision: When MachineGuard predicts a failure, how often is it actually right? (High precision means few false alarms). Recall: Out of all actual machine breakdowns, how many did our model catch? (High recall means few missed breakdowns).",
    technicalAnswer:
      "Precision = TP / (TP + FP). It quantifies the positive predictive value (cost of unnecessary technician dispatches). Recall = TP / (TP + FN). It quantifies sensitivity (cost of missed machine crashes and damaged tooling). On our test set, both Precision and Recall were exactly 0.8235 (82.35%).",
    examinerFollowUp: "Which is worse in a factory: a false positive or a false negative? (Answer: A false negative is usually far worse because an unpredicted breakdown can destroy the spindle, ruin expensive workpieces, and endanger operator safety.)",
  },
  {
    id: 18,
    category: "Metrics & Thresholds",
    question: "What is the F1-Score, and why use the harmonic mean?",
    simpleAnswer:
      "F1-score is a single number that balances precision and recall. It uses the harmonic mean instead of a simple average because the harmonic mean heavily punishes extreme imbalances—if either precision or recall is zero, the F1-score drops to zero.",
    technicalAnswer:
      "F1 = 2 * (Precision * Recall) / (Precision + Recall). The harmonic mean is used because it calculates the reciprocal of the arithmetic mean of reciprocals. If an arithmetic mean were used, a model with 100% recall and 0% precision would get a deceptive 50% score. The harmonic mean forces both metrics to be high.",
    examinerFollowUp: "What was the final F1-score achieved on the held-out test set? (Answer: Exactly 0.8235 [82.35%].)",
  },
  {
    id: 19,
    category: "Metrics & Thresholds",
    question: "Explain the four numbers in the project's test confusion matrix.",
    simpleAnswer:
      "On 1,500 test machines: TN = 1,440 normal machines correctly identified; FP = 9 false alarms (normal machines flagged as failing); FN = 9 missed failures (machines that failed without an alert); TP = 42 real failures successfully caught in advance.",
    technicalAnswer:
      "The test confusion matrix on 1,500 held-out samples: TN=1440, FP=9, FN=9, TP=42. Specificity = 1440/(1440+9) = 99.38%. Recall = 42/(42+9) = 82.35%. Precision = 42/(42+9) = 82.35%. Overall test accuracy = (1440+42)/1500 = 98.80%.",
    examinerFollowUp: "How many actual failures were in the test set? (Answer: 51 failures total: 42 true positives + 9 false negatives.)",
  },
  {
    id: 20,
    category: "Metrics & Thresholds",
    question: "What is ROC-AUC vs PR-AUC, and what were our scores?",
    simpleAnswer:
      "ROC-AUC measures how well the model ranks failures above normal machines across all thresholds (our score: 0.9876). PR-AUC focuses specifically on precision and recall for rare failures (our score: 0.8905). PR-AUC is much more informative for imbalanced data.",
    technicalAnswer:
      "ROC-AUC evaluates True Positive Rate vs False Positive Rate. Because TN is huge (1,440), FPR remains small even with many false positives, making ROC-AUC look overly optimistic. PR-AUC (Average Precision) integrates Precision over Recall without including TN, providing a rigorous metric for rare-class detection. Our test ROC-AUC was 0.9876 and PR-AUC was 0.8905.",
    examinerFollowUp: "What would the PR-AUC of a random guessing model be on this dataset? (Answer: The base prevalence: 0.0339, or 3.39%.)",
  },
  {
    id: 21,
    category: "Metrics & Thresholds",
    question: "Why did we change the decision threshold from 0.50 to 0.56?",
    simpleAnswer:
      "Machine learning models output a probability, and a threshold decides when to raise the red flag. At 0.50, the model had 10 false alarms on the validation data. By slightly raising the threshold to 0.56, false alarms dropped by 40% (to 6) while keeping strong 80.4% failure recall and peaking validation F1 at 0.8367.",
    technicalAnswer:
      "Threshold optimization was conducted strictly on the 1,500 validation partition. Shifting the cutoff from default 0.50 to optimal 0.56 maximized validation F1 from 0.8155 to 0.8367 and improved validation precision from 0.8077 to 0.8723. When evaluated on the test set, threshold 0.56 improved test precision from 0.7636 to 0.8235 and test F1 from 0.7925 to 0.8235.",
    examinerFollowUp: "Was the test set used to pick threshold 0.56? (Answer: No! The threshold was chosen strictly on the validation set to prevent test leakage.)",
  },
  {
    id: 22,
    category: "Architecture & Limitations",
    question: "What are the top three most important features in the Random Forest model?",
    simpleAnswer:
      "1. Rotational speed (20.10%), 2. Mechanical Power (19.43%), and 3. Torque (18.14%). Engineered features accounted for over 40.4% of the model's total predictive power!",
    technicalAnswer:
      "Based on Mean Decrease in Impurity (Gini importance): Rotational speed [rpm] is #1 (0.2010), mechanical_power_kw is #2 (0.1943), and Torque [Nm] is #3 (0.1814), followed by Tool wear (0.1412), wear_load (0.1159), and temperature_difference (0.0938). Together, the three domain-engineered features account for 40.4% of total feature importance.",
    examinerFollowUp: "Does high feature importance prove that high speed causes failure? (Answer: No. Feature importance measures predictive contribution in the model's splits, not physical causality.)",
  },
  {
    id: 23,
    category: "Architecture & Limitations",
    question: "How does the software architecture work from frontend to backend?",
    simpleAnswer:
      "The user enters machine readings into the React + TypeScript frontend. The frontend sends an HTTP POST request to the FastAPI backend at `/api/predict`. FastAPI validates the inputs using Pydantic, passes them through the scikit-learn Pipeline (feature engineering, scaling, Random Forest), calculates probability and risk tier, and sends back a JSON response in milliseconds.",
    technicalAnswer:
      "The architecture consists of: (1) Client: React 18, TypeScript, Tailwind CSS, Lucide icons, Vite. (2) Network: REST JSON over HTTP. (3) Server: FastAPI, Uvicorn, Pydantic schemas (MachineInput/PredictionResponse). (4) ML Pipeline: Scikit-learn Pipeline loaded via joblib as a thread-safe singleton ModelService, executing IndustrialFeatureEngineer -> ColumnTransformer -> RandomForestClassifier. (5) Hosting: Vercel frontend, Render backend.",
    examinerFollowUp: "What happens if an invalid temperature like -500 K is submitted? (Answer: Pydantic rejects it with HTTP 422 Unprocessable Entity before it ever reaches the machine learning model.)",
  },
  {
    id: 24,
    category: "Architecture & Limitations",
    question: "What is the role of Pydantic in the backend?",
    simpleAnswer:
      "Pydantic acts as the digital security guard. It inspects every incoming web request to make sure numbers are within physically realistic boundaries (e.g. positive torque, realistic temperatures) and returns clear error messages if someone sends corrupted data.",
    technicalAnswer:
      "Pydantic enforces strict runtime data validation and serialization using Python type hints. In MachineGuard AI, `MachineInput` validates that machine type is in {'L','M','H'}, air temperature is between 250 K and 350 K, spindle speed > 0, and torque >= 0. It guarantees type safety before scikit-learn numpy transformations.",
    examinerFollowUp: "Why is input validation critical in machine learning APIs? (Answer: Because machine learning models will silently output nonsensical predictions when given garbage or out-of-distribution inputs.)",
  },
  {
    id: 25,
    category: "Architecture & Limitations",
    question: "What are the honest limitations of our project?",
    simpleAnswer:
      "1. The AI4I 2020 dataset is synthetic, not captured from a physical factory. 2. It reflects a single milling machine type, not an entire plant. 3. It uses point-in-time snapshots rather than continuous vibration waveforms. 4. Our system is an educational decision-support tool, not an autonomous machine controller.",
    technicalAnswer:
      "Key limitations: (1) Synthetic benchmark origin with idealized physical failure equations; (2) Lack of high-frequency accelerometer vibration telemetry (acoustic emission / FFT vibration spectra); (3) Absence of concept drift handling for seasonal ambient shop temperature fluctuations; (4) Binary failure prediction rather than continuous Remaining Useful Life (RUL) regression; (5) Risk of secondary failure cascading in multi-axis machining centers.",
    examinerFollowUp: "Would you deploy this directly to automatically shut down factory lines? (Answer: No. It should be run in parallel shadow-mode alongside human maintenance engineers to validate reliability on real machine telemetry first.)",
  },
  {
    id: 26,
    category: "Architecture & Limitations",
    question: "If you had 3 more months on this project, what would you improve?",
    simpleAnswer:
      "1. Train on real industrial sensor vibration data. 2. Predict Remaining Useful Life (RUL in hours) rather than just binary Yes/No. 3. Add multi-class diagnosis to distinguish whether the impending failure is Tool Wear, Overheat, or Motor Overload. 4. Implement SHAP values for real-time explainability of individual predictions.",
    technicalAnswer:
      "Key extensions: (1) Predict continuous Remaining Useful Life (RUL) using Survival Analysis / Weibull regression; (2) Integrate high-frequency accelerometer vibration data via 1D-CNN or spectrogram-based ResNet; (3) Multi-label classification for exact failure mode attribution (TWF vs HDF vs PWF vs OSF); (4) Local explainability via TreeSHAP for real-time feature attribution in operator dashboards; (5) Edge deployment using ONNX runtime on industrial microcontrollers.",
    examinerFollowUp: "Why is Remaining Useful Life (RUL) often preferred in industry over binary classification? (Answer: Because knowing a tool has 14 hours left allows maintenance to be scheduled during planned shift changes without stopping active production.)",
  },
];
