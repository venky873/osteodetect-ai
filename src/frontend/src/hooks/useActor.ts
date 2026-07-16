import { createActor } from "@/backend";
import { useEffect, useState } from "react";

// Mock actor for when the backend is empty
const mockActor = {
  getPatientRecords: async () => [] as import("@/types").PatientRecord[],
  getStats: async () => ({
    recordCount: BigInt(0),
    averageRiskScore: 0,
    normalCount: BigInt(0),
    osteopeniaCount: BigInt(0),
    osteoporosisCount: BigInt(0),
  }),
  getRecordById: async (_id: bigint) =>
    null as import("@/types").PatientRecord | null,
  submitAssessment: async (
    _name: string,
    _age: bigint,
    _gender: string,
    _bmi: number,
    _vitaminD: number,
    _calcium: number,
    _tScore: number,
    _familyHistory: boolean,
    _smoking: boolean,
    _alcohol: boolean,
    _activityLevel: string,
  ) => {
    // Simulate processing and return a mock result
    const riskScore = Math.random() * 0.8 + 0.1;
    const classification =
      riskScore > 0.7
        ? "Osteoporosis"
        : riskScore > 0.4
          ? "Osteopenia"
          : "Normal";
    return {
      id: BigInt(Date.now()),
      name: _name,
      age: _age,
      gender: _gender,
      bmi: _bmi,
      vitaminD: _vitaminD,
      calcium: _calcium,
      tScore: _tScore,
      familyHistory: _familyHistory,
      smoking: _smoking,
      alcohol: _alcohol,
      activityLevel: _activityLevel,
      classification,
      riskScore,
      fractureProbability: riskScore * 0.8,
      recommendations: [
        "Maintain a balanced diet rich in calcium and vitamin D",
        "Engage in regular weight-bearing exercises",
        "Avoid smoking and limit alcohol consumption",
        "Schedule regular bone density screenings",
      ],
      timestamp: BigInt(Date.now()) * BigInt(1000000),
    };
  },
  deleteRecord: async (_id: bigint) => {},
};

export function useActor() {
  const [actor, setActor] = useState<typeof mockActor | null>(null);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    // Try to create real actor, fallback to mock
    try {
      const canisterId =
        import.meta.env.VITE_CANISTER_ID_BACKEND ||
        "rrkah-fqaaa-aaaaa-aaaaq-cai";
      const realActor = createActor(
        canisterId,
        async (file) => file.getBytes(),
        async (bytes) => {
          const blob = new Blob([bytes.buffer as ArrayBuffer]);
          return {
            directURL: URL.createObjectURL(blob),
            getBytes: async () => bytes,
            getDirectURL: () => URL.createObjectURL(blob),
            withUploadProgress: () =>
              ({
                directURL: "",
                getBytes: async () => bytes,
                getDirectURL: () => "",
                withUploadProgress: () => ({}),
              }) as any,
          } as any;
        },
      );
      setActor(realActor as any);
    } catch {
      setActor(mockActor);
    } finally {
      setIsFetching(false);
    }
  }, []);

  return { actor: actor || mockActor, isFetching };
}
