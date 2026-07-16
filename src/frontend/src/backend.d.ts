import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PatientRecord {
    id: bigint;
    age: bigint;
    bmi: number;
    activityLevel: string;
    alcohol: boolean;
    recommendations: Recommendations;
    fractureProbability: number;
    name: string;
    calcium: number;
    tScore: number;
    smoking: boolean;
    gender: string;
    timestamp: bigint;
    familyHistory: boolean;
    riskScore: number;
    vitaminD: number;
    classification: string;
}
export type Recommendations = Array<string>;
export interface backendInterface {
    deleteRecord(id: bigint): Promise<boolean>;
    getPatientRecords(): Promise<Array<PatientRecord>>;
    getRecordById(id: bigint): Promise<PatientRecord | null>;
    getStats(): Promise<{
        osteopeniaCount: bigint;
        osteoporosisCount: bigint;
        averageRiskScore: number;
        normalCount: bigint;
        recordCount: bigint;
    }>;
    submitAssessment(name: string, age: bigint, gender: string, bmi: number, vitaminD: number, calcium: number, tScore: number, familyHistory: boolean, smoking: boolean, alcohol: boolean, rawActivityLevel: string): Promise<PatientRecord>;
}
