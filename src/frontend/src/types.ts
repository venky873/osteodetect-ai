export interface PatientRecord {
  id: bigint;
  name: string;
  age: bigint;
  gender: string;
  bmi: number;
  vitaminD: number;
  calcium: number;
  tScore: number;
  familyHistory: boolean;
  smoking: boolean;
  alcohol: boolean;
  activityLevel: string;
  classification: string;
  riskScore: number;
  fractureProbability: number;
  recommendations: string[];
  timestamp: bigint;
}

export interface Stats {
  recordCount: bigint;
  averageRiskScore: number;
  normalCount: bigint;
  osteopeniaCount: bigint;
  osteoporosisCount: bigint;
}
