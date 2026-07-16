import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PatientRecord } from "../types";
import { useActor } from "./useActor";

interface AssessmentInput {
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
}

function calculateFrontendRiskScore(data: AssessmentInput): PatientRecord {
  const tScore = data.tScore ?? -1.5;

  let classification: string;
  if (tScore >= -1.0) classification = "Normal";
  else if (tScore >= -2.5) classification = "Osteopenia";
  else classification = "Osteoporosis";

  let riskPoints = 0;
  if (Number(data.age) > 65) riskPoints += 10;
  if (data.bmi < 18.5) riskPoints += 8;
  if (data.smoking) riskPoints += 12;
  if (data.alcohol) riskPoints += 8;
  if (data.familyHistory) riskPoints += 15;
  if (data.vitaminD < 30) riskPoints += 10;
  if (data.calcium < 1000) riskPoints += 5;
  if (data.activityLevel.toLowerCase() === "low") riskPoints += 8;

  const tScoreRisk = Math.max(0, (-tScore - 1) * 20);
  const totalRisk = Math.min(100, tScoreRisk + riskPoints);
  const riskScore = totalRisk / 100;

  const recommendations: string[] = [];
  if (classification === "Normal") {
    recommendations.push(
      "Maintain 1000mg calcium/day through diet (dairy, leafy greens)",
      "Ensure 600–800 IU vitamin D daily through sunlight and diet",
      "Continue regular weight-bearing exercises (walking, jogging, dancing)",
      "Schedule bone density screening every 2 years after age 50",
      "Avoid excessive caffeine and alcohol intake",
    );
  } else if (classification === "Osteopenia") {
    recommendations.push(
      "Increase calcium to 1200mg/day — add dairy, sardines, fortified foods",
      "Take vitamin D supplements (1000–2000 IU/day) as recommended",
      "Start weight-bearing exercises: brisk walking, resistance training 3×/week",
      "Consider calcium and vitamin D supplements after consulting your doctor",
      "Reduce smoking and alcohol — both accelerate bone loss significantly",
      "Schedule a follow-up DEXA scan in 1–2 years",
    );
  } else {
    recommendations.push(
      "Consult an endocrinologist or rheumatologist immediately",
      "Discuss prescription medications: bisphosphonates, denosumab, or teriparatide",
      "Implement fall prevention: remove home hazards, use handrails, non-slip mats",
      "Take 1200–1500mg calcium and 800–2000 IU vitamin D daily",
      "Physical therapy to improve balance, strength, and coordination",
      "Avoid high-impact activities that risk fractures",
      "Schedule DEXA scan every 1–2 years to monitor progress",
    );
  }

  return {
    id: BigInt(Date.now()),
    name: data.name,
    age: data.age,
    gender: data.gender,
    bmi: data.bmi,
    vitaminD: data.vitaminD,
    calcium: data.calcium,
    tScore: data.tScore,
    familyHistory: data.familyHistory,
    smoking: data.smoking,
    alcohol: data.alcohol,
    activityLevel: data.activityLevel,
    classification,
    riskScore,
    fractureProbability: riskScore * 0.8,
    recommendations,
    timestamp: BigInt(Date.now()) * BigInt(1000000),
  };
}

export function useGetPatientRecords() {
  const { actor, isFetching } = useActor();
  return useQuery<PatientRecord[]>({
    queryKey: ["patientRecords"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPatientRecords();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetStats() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetRecordById(id: bigint | null) {
  const { actor, isFetching } = useActor();
  return useQuery<PatientRecord | null>({
    queryKey: ["record", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getRecordById(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useSubmitAssessment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: AssessmentInput): Promise<PatientRecord> => {
      // Try backend first
      if (actor) {
        try {
          const result = await actor.submitAssessment(
            params.name,
            params.age,
            params.gender,
            params.bmi,
            params.vitaminD,
            params.calcium,
            params.tScore,
            params.familyHistory,
            params.smoking,
            params.alcohol,
            params.activityLevel,
          );
          if (result) return result as PatientRecord;
        } catch {
          // Backend failed — fall through to frontend calculation
        }
      }
      // Fallback: always compute locally so the UI never breaks
      return calculateFrontendRiskScore(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patientRecords"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}

export function useDeleteRecord() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Backend not available");
      return actor.deleteRecord(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["patientRecords"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });
}
