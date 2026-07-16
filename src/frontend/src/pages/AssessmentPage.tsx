import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Activity,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Scan,
  Shield,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Page } from "../App";
import { useSubmitAssessment } from "../hooks/useQueries";
import type { PatientRecord } from "../types";

interface AssessmentPageProps {
  onComplete: (record: PatientRecord) => void;
  onNavigate: (page: Page) => void;
}

interface FormData {
  // Step 1
  name: string;
  age: string;
  gender: string;
  // Step 2
  bmi: string;
  vitaminD: string;
  calcium: string;
  // Step 3
  tScore: string;
  // Step 4
  familyHistory: boolean;
  smoking: boolean;
  alcohol: boolean;
  activityLevel: string;
}

const TOTAL_STEPS = 4;

const stepConfig = [
  {
    label: "Personal Info",
    icon: User,
    description: "Basic demographic details",
  },
  {
    label: "Body Metrics",
    icon: Activity,
    description: "Clinical measurements",
  },
  { label: "Bone Scan", icon: Scan, description: "DEXA scan results" },
  { label: "Risk Factors", icon: Shield, description: "Lifestyle & history" },
];

export default function AssessmentPage({ onComplete }: AssessmentPageProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>({
    name: "",
    age: "",
    gender: "",
    bmi: "",
    vitaminD: "",
    calcium: "",
    tScore: "",
    familyHistory: false,
    smoking: false,
    alcohol: false,
    activityLevel: "",
  });
  const [direction, setDirection] = useState(1);

  const submitMutation = useSubmitAssessment();

  const updateField = <K extends keyof FormData>(
    key: K,
    value: FormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const validateStep = (): boolean => {
    if (step === 1) {
      if (!form.name.trim()) {
        toast.error("Please enter your name");
        return false;
      }
      if (!form.age || Number(form.age) < 1 || Number(form.age) > 120) {
        toast.error("Please enter a valid age");
        return false;
      }
      if (!form.gender) {
        toast.error("Please select your gender");
        return false;
      }
    }
    if (step === 2) {
      const bmi = Number(form.bmi);
      if (!form.bmi || bmi < 10 || bmi > 50) {
        toast.error("BMI must be between 10 and 50");
        return false;
      }
      if (!form.vitaminD || Number(form.vitaminD) < 0) {
        toast.error("Please enter a valid Vitamin D level");
        return false;
      }
      if (!form.calcium || Number(form.calcium) < 0) {
        toast.error("Please enter a valid Calcium level");
        return false;
      }
    }
    if (step === 3) {
      const ts = Number(form.tScore);
      if (!form.tScore || ts < -4 || ts > 2) {
        toast.error("T-Score must be between -4.0 and 2.0");
        return false;
      }
    }
    if (step === 4) {
      if (!form.activityLevel) {
        toast.error("Please select your activity level");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep()) return;
    if (step < TOTAL_STEPS) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    try {
      const result = await submitMutation.mutateAsync({
        name: form.name.trim(),
        age: BigInt(Math.round(Number(form.age))),
        gender: form.gender,
        bmi: Number(form.bmi),
        vitaminD: Number(form.vitaminD),
        calcium: Number(form.calcium),
        tScore: Number(form.tScore),
        familyHistory: form.familyHistory,
        smoking: form.smoking,
        alcohol: form.alcohol,
        activityLevel: form.activityLevel,
      });
      toast.success("Assessment complete!");
      onComplete(result);
    } catch (err) {
      toast.error(
        err instanceof Error
          ? err.message
          : "Assessment failed. Please try again.",
      );
    }
  };

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 40 : -40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -40 : 40 }),
  };

  return (
    <div className="min-h-screen mesh-bg py-12">
      <div className="container mx-auto px-4 sm:px-6 max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">
            Bone Health Assessment
          </h1>
          <p className="text-muted-foreground">
            Complete all 4 steps for your personalized risk analysis
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            {/* Connecting line */}
            <div className="absolute left-0 right-0 top-5 h-0.5 bg-border -z-0" />
            <div
              className="absolute left-0 top-5 h-0.5 bg-primary -z-0 transition-all duration-500"
              style={{ width: `${((step - 1) / (TOTAL_STEPS - 1)) * 100}%` }}
            />
            {stepConfig.map((s, i) => {
              const stepNum = i + 1;
              const isCompleted = step > stepNum;
              const isActive = step === stepNum;
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="flex flex-col items-center gap-2 z-10"
                >
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      isCompleted
                        ? "bg-primary border-primary"
                        : isActive
                          ? "bg-card border-primary shadow-glow"
                          : "bg-card border-border"
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle className="h-5 w-5 text-primary-foreground" />
                    ) : (
                      <Icon
                        className={`h-5 w-5 ${isActive ? "text-primary" : "text-muted-foreground"}`}
                      />
                    )}
                  </div>
                  <div className="hidden sm:block text-center">
                    <p
                      className={`text-xs font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}
                    >
                      {s.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Card */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <Card className="shadow-card-hover border-border">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      {(() => {
                        const Icon = stepConfig[step - 1].icon;
                        return <Icon className="h-5 w-5 text-primary" />;
                      })()}
                    </div>
                    <div>
                      <CardTitle className="font-display text-xl">
                        Step {step}: {stepConfig[step - 1].label}
                      </CardTitle>
                      <CardDescription>
                        {stepConfig[step - 1].description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Step 1: Personal Info */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="e.g. Priya Sharma"
                          value={form.name}
                          onChange={(e) => updateField("name", e.target.value)}
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="age">Age (years)</Label>
                        <Input
                          id="age"
                          type="number"
                          placeholder="e.g. 55"
                          value={form.age}
                          onChange={(e) => updateField("age", e.target.value)}
                          min={1}
                          max={120}
                          className="h-11"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <div className="grid grid-cols-3 gap-3">
                          {["Male", "Female", "Other"].map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => updateField("gender", g)}
                              className={`py-3 rounded-xl border-2 text-sm font-medium transition-all duration-200 ${
                                form.gender === g
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border text-muted-foreground hover:border-primary/40 hover:bg-muted"
                              }`}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Body Metrics */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="bmi">
                          Body Mass Index (BMI)
                          <span className="ml-2 text-xs text-muted-foreground">
                            (10–50)
                          </span>
                        </Label>
                        <Input
                          id="bmi"
                          type="number"
                          step="0.1"
                          placeholder="e.g. 24.5"
                          value={form.bmi}
                          onChange={(e) => updateField("bmi", e.target.value)}
                          min={10}
                          max={50}
                          className="h-11"
                        />
                        <p className="text-xs text-muted-foreground">
                          Calculate: weight(kg) ÷ height(m)²
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="vitaminD">
                          Vitamin D Level (ng/mL)
                        </Label>
                        <Input
                          id="vitaminD"
                          type="number"
                          step="0.1"
                          placeholder="e.g. 35.0"
                          value={form.vitaminD}
                          onChange={(e) =>
                            updateField("vitaminD", e.target.value)
                          }
                          className="h-11"
                        />
                        <p className="text-xs text-muted-foreground">
                          Normal range: 20–50 ng/mL. Deficiency: &lt;20 ng/mL
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="calcium">
                          Blood Calcium Level (mg/dL)
                        </Label>
                        <Input
                          id="calcium"
                          type="number"
                          step="0.1"
                          placeholder="e.g. 9.5"
                          value={form.calcium}
                          onChange={(e) =>
                            updateField("calcium", e.target.value)
                          }
                          className="h-11"
                        />
                        <p className="text-xs text-muted-foreground">
                          Normal range: 8.5–10.5 mg/dL
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 3: T-Score */}
                  {step === 3 && (
                    <div className="space-y-5">
                      <div className="rounded-xl bg-primary/5 border border-primary/15 p-4 space-y-2">
                        <h3 className="font-semibold text-sm text-foreground flex items-center gap-2">
                          <Scan className="h-4 w-4 text-primary" />
                          What is a T-Score?
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          A T-score compares your bone density to a healthy
                          young adult. It's obtained from a DEXA (dual-energy
                          X-ray absorptiometry) scan.
                        </p>
                      </div>

                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-xl p-3 text-center badge-normal">
                          <p className="font-bold text-sm">≥ −1.0</p>
                          <p className="text-xs mt-0.5">Normal</p>
                        </div>
                        <div className="rounded-xl p-3 text-center badge-osteopenia">
                          <p className="font-bold text-sm">−2.5 to −1.0</p>
                          <p className="text-xs mt-0.5">Osteopenia</p>
                        </div>
                        <div className="rounded-xl p-3 text-center badge-osteoporosis">
                          <p className="font-bold text-sm">≤ −2.5</p>
                          <p className="text-xs mt-0.5">Osteoporosis</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="tScore">
                          Your T-Score
                          <span className="ml-2 text-xs text-muted-foreground">
                            (range: −4.0 to 2.0)
                          </span>
                        </Label>
                        <Input
                          id="tScore"
                          type="number"
                          step="0.1"
                          placeholder="e.g. -1.5"
                          value={form.tScore}
                          onChange={(e) =>
                            updateField("tScore", e.target.value)
                          }
                          min={-4}
                          max={2}
                          className="h-11"
                        />
                        <p className="text-xs text-muted-foreground">
                          If you don't have a DEXA scan result, enter 0 and the
                          AI will estimate from other factors.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Risk Factors */}
                  {step === 4 && (
                    <div className="space-y-5">
                      {[
                        {
                          key: "familyHistory" as const,
                          label: "Family History of Osteoporosis",
                          description:
                            "Parent or sibling with osteoporosis or hip fracture",
                        },
                        {
                          key: "smoking" as const,
                          label: "Current Smoker",
                          description: "Smoking accelerates bone loss",
                        },
                        {
                          key: "alcohol" as const,
                          label: "Heavy Alcohol Use",
                          description: "More than 2 drinks per day regularly",
                        },
                      ].map(({ key, label, description }) => (
                        <div
                          key={key}
                          className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/30"
                        >
                          <div className="flex-1">
                            <p className="font-medium text-sm text-foreground">
                              {label}
                            </p>
                            <p className="text-xs text-muted-foreground mt-0.5">
                              {description}
                            </p>
                          </div>
                          <Switch
                            checked={form[key]}
                            onCheckedChange={(v) => updateField(key, v)}
                          />
                        </div>
                      ))}

                      <div className="space-y-2">
                        <Label>Physical Activity Level</Label>
                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { value: "Low", desc: "Mostly sedentary" },
                            { value: "Moderate", desc: "Some exercise" },
                            { value: "High", desc: "Regular exercise" },
                          ].map((a) => (
                            <button
                              key={a.value}
                              type="button"
                              onClick={() =>
                                updateField("activityLevel", a.value)
                              }
                              className={`py-3 px-2 rounded-xl border-2 text-sm font-medium transition-all duration-200 text-center ${
                                form.activityLevel === a.value
                                  ? "border-primary bg-primary/10 text-primary"
                                  : "border-border text-muted-foreground hover:border-primary/40 hover:bg-muted"
                              }`}
                            >
                              <span className="block font-semibold">
                                {a.value}
                              </span>
                              <span className="block text-xs mt-0.5 opacity-75">
                                {a.desc}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </Button>

          <span className="text-sm text-muted-foreground">
            {step} / {TOTAL_STEPS}
          </span>

          {step < TOTAL_STEPS ? (
            <Button
              onClick={handleNext}
              className="gap-2 bg-primary text-primary-foreground"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              disabled={submitMutation.isPending}
              className="gap-2 bg-primary text-primary-foreground min-w-[140px]"
            >
              {submitMutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Activity className="h-4 w-4" />
                  Get Results
                </>
              )}
            </Button>
          )}
        </div>

        {/* Analyzing overlay */}
        <AnimatePresence>
          {submitMutation.isPending && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-card border border-border rounded-2xl p-8 text-center max-w-sm mx-4 shadow-card-hover"
              >
                <div className="relative h-20 w-20 mx-auto mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                  <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                  <div className="absolute inset-3 rounded-full bg-primary/10 flex items-center justify-center">
                    <Activity className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  Analyzing Your Data
                </h3>
                <p className="text-muted-foreground text-sm">
                  Our AI is processing your bone health indicators using the CNN
                  + Clinical Feature Fusion model...
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    "Processing data",
                    "Running AI model",
                    "Generating report",
                  ].map((t, i) => (
                    <div key={t} className="text-center">
                      <div className="h-1.5 rounded-full bg-primary/20 mb-1 overflow-hidden">
                        <motion.div
                          className="h-full bg-primary rounded-full"
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 0.8, delay: i * 0.3 }}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground">{t}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
