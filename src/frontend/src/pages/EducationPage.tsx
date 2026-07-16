import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  ChevronRight,
  Dumbbell,
  Globe,
  Heart,
  Info,
  Salad,
  Shield,
  TrendingDown,
} from "lucide-react";
import { motion } from "motion/react";
import type { Page } from "../App";

interface EducationPageProps {
  onNavigate: (page: Page) => void;
}

const riskFactors = [
  {
    icon: "👵",
    label: "Age",
    desc: "Risk increases significantly after 50 (women) and 70 (men)",
  },
  {
    icon: "♀",
    label: "Female Sex",
    desc: "Women have lower peak bone mass and faster post-menopause loss",
  },
  {
    icon: "⚖️",
    label: "Low BMI",
    desc: "BMI under 19 is associated with lower bone density",
  },
  {
    icon: "🧬",
    label: "Family History",
    desc: "First-degree relative with osteoporosis or hip fracture",
  },
  {
    icon: "☀️",
    label: "Vitamin D Deficiency",
    desc: "Below 20 ng/mL impairs calcium absorption significantly",
  },
  {
    icon: "🥛",
    label: "Low Calcium Diet",
    desc: "Chronic calcium deficiency causes bone resorption",
  },
  {
    icon: "🚬",
    label: "Smoking",
    desc: "Accelerates bone loss by 1–1.5% per year in smokers",
  },
  {
    icon: "🍷",
    label: "Excessive Alcohol",
    desc: "More than 2 drinks/day impairs bone formation",
  },
  {
    icon: "🛋️",
    label: "Sedentary Lifestyle",
    desc: "Lack of weight-bearing activity reduces bone stimulation",
  },
  {
    icon: "💊",
    label: "Corticosteroids",
    desc: "Long-term use (3+ months) greatly increases fracture risk",
  },
  {
    icon: "🩺",
    label: "Medical Conditions",
    desc: "Rheumatoid arthritis, celiac disease, inflammatory bowel disease",
  },
  {
    icon: "🫀",
    label: "Early Menopause",
    desc: "Before age 45 increases osteoporosis risk substantially",
  },
];

const calciumFoodTable = [
  { food: "Yogurt, plain (1 cup)", calcium: 450, vitD: 3 },
  { food: "Sardines, canned (3 oz)", calcium: 325, vitD: 164 },
  { food: "Milk, whole (1 cup)", calcium: 300, vitD: 98 },
  { food: "Tofu, firm (½ cup)", calcium: 350, vitD: 0 },
  { food: "Cheddar Cheese (1 oz)", calcium: 200, vitD: 6 },
  { food: "Kale, cooked (1 cup)", calcium: 180, vitD: 0 },
  { food: "Broccoli, cooked (1 cup)", calcium: 62, vitD: 0 },
  { food: "Almonds (1 oz)", calcium: 76, vitD: 0 },
  { food: "Fortified OJ (1 cup)", calcium: 350, vitD: 100 },
  { food: "Salmon, cooked (3 oz)", calcium: 15, vitD: 570 },
];

const exerciseTypes = [
  {
    type: "Weight-Bearing Aerobic",
    icon: Activity,
    examples: [
      "Walking",
      "Jogging",
      "Hiking",
      "Tennis",
      "Dancing",
      "Stair climbing",
    ],
    benefit: "Directly stimulates bone formation in hips and spine",
    frequency: "30+ min, 5×/week",
    intensity: "Moderate",
  },
  {
    type: "Resistance / Strength",
    icon: Dumbbell,
    examples: [
      "Free weights",
      "Weight machines",
      "Resistance bands",
      "Body-weight squats",
    ],
    benefit: "Builds muscle that protects bones; increases bone density",
    frequency: "2–3×/week with rest days",
    intensity: "Moderate-High",
  },
  {
    type: "Balance & Flexibility",
    icon: Shield,
    examples: ["Yoga", "Tai chi", "Pilates", "Stretching", "Balance board"],
    benefit: "Prevents falls which cause fractures; improves posture",
    frequency: "Daily (even brief sessions)",
    intensity: "Low-Moderate",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function EducationPage({ onNavigate }: EducationPageProps) {
  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Hero */}
      <div className="bg-primary/5 border-b border-primary/10 py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4">
              <BookOpen className="h-3.5 w-3.5" />
              Bone Health Education Center
            </span>
            <h1 className="font-display text-4xl font-bold text-foreground mb-3">
              Understanding Osteoporosis
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Comprehensive guide to osteoporosis: what it is, how it's
              diagnosed, risk factors, nutrition, and exercise recommendations
              based on WHO and clinical guidelines.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 py-12 space-y-16 max-w-5xl">
        {/* What is Osteoporosis */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Info className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              What is Osteoporosis?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {[
              {
                label: "Silent Disease",
                desc: "Often has no symptoms until a fracture occurs, making early detection crucial.",
              },
              {
                label: "Bone Remodeling",
                desc: "Normally, old bone is removed (resorption) and new bone forms. Osteoporosis disrupts this balance.",
              },
              {
                label: "Fracture Risk",
                desc: "Fragility fractures (from minor falls or even coughing) are the primary clinical consequence.",
              },
            ].map((item) => (
              <Card key={item.label} className="border-border shadow-xs">
                <CardContent className="pt-5">
                  <p className="font-semibold text-foreground mb-2">
                    {item.label}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="pt-5">
              <p className="text-foreground leading-relaxed">
                Osteoporosis is characterized by low bone mass and deterioration
                of bone tissue, leading to fragile bones susceptible to
                fracture. It affects over 200 million people worldwide. Peak
                bone mass is achieved between ages 25–30; after that, bone
                density gradually declines. In women, the decline accelerates
                after menopause due to estrogen loss. The WHO defines
                osteoporosis by a T-score of ≤ −2.5 standard deviations below
                peak young adult mean bone density.
              </p>
            </CardContent>
          </Card>
        </motion.section>

        {/* T-Score Explanation */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingDown className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              T-Score & DEXA Scan
            </h2>
          </div>

          <p className="text-muted-foreground mb-6 leading-relaxed">
            A T-score is obtained from a DEXA (Dual-Energy X-ray Absorptiometry)
            scan, the gold standard for measuring bone mineral density (BMD). It
            compares your BMD to a healthy young adult of the same gender at
            peak bone density.
          </p>

          <div className="overflow-hidden rounded-xl border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">T-Score Range</TableHead>
                  <TableHead className="font-semibold">
                    Classification
                  </TableHead>
                  <TableHead className="font-semibold">Meaning</TableHead>
                  <TableHead className="font-semibold">
                    Action Required
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono font-medium">
                    &ge; −1.0
                  </TableCell>
                  <TableCell>
                    <span className="badge-normal px-2.5 py-1 rounded-full text-xs font-semibold">
                      Normal
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    Bone density is within normal range
                  </TableCell>
                  <TableCell className="text-sm">
                    Preventive measures, regular check-ups
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono font-medium">
                    −2.5 to −1.0
                  </TableCell>
                  <TableCell>
                    <span className="badge-osteopenia px-2.5 py-1 rounded-full text-xs font-semibold">
                      Osteopenia
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    Lower than normal, not yet osteoporosis
                  </TableCell>
                  <TableCell className="text-sm">
                    Lifestyle changes, supplements, monitoring
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono font-medium">
                    &le; −2.5
                  </TableCell>
                  <TableCell>
                    <span className="badge-osteoporosis px-2.5 py-1 rounded-full text-xs font-semibold">
                      Osteoporosis
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    Significantly low bone density
                  </TableCell>
                  <TableCell className="text-sm">
                    Medical treatment, fall prevention
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono font-medium">
                    &le; −2.5 + fracture
                  </TableCell>
                  <TableCell>
                    <span className="badge-osteoporosis px-2.5 py-1 rounded-full text-xs font-semibold">
                      Severe
                    </span>
                  </TableCell>
                  <TableCell className="text-muted-foreground text-sm">
                    Osteoporosis with fragility fracture
                  </TableCell>
                  <TableCell className="text-sm">
                    Urgent medical intervention required
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </motion.section>

        {/* WHO FRAX Score */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Globe className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              WHO FRAX Score
            </h2>
          </div>

          <Card className="border-border shadow-card">
            <CardContent className="pt-6">
              <p className="text-foreground leading-relaxed mb-4">
                The <strong>FRAX (Fracture Risk Assessment Tool)</strong>,
                developed by the WHO, calculates the 10-year probability of
                major osteoporotic fractures and hip fractures. Unlike T-score
                alone, FRAX integrates multiple clinical risk factors:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                {[
                  "Age & Sex",
                  "Prior Fracture",
                  "Parent Hip Fracture",
                  "Smoking",
                  "Glucocorticoids",
                  "Rheumatoid Arthritis",
                  "Secondary Osteoporosis",
                  "Alcohol ≥3 units/day",
                  "BMI",
                ].map((factor) => (
                  <div
                    key={factor}
                    className="flex items-center gap-2 text-sm text-foreground"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-primary shrink-0" />
                    {factor}
                  </div>
                ))}
              </div>
              <div className="rounded-xl bg-primary/5 border border-primary/15 p-4">
                <p className="text-sm text-foreground font-medium">
                  Treatment Threshold (General)
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  FRAX 10-year hip fracture probability &ge; 3% <em>or</em>{" "}
                  major osteoporotic fracture probability &ge; 20% typically
                  indicates pharmacological treatment consideration.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* Risk Factors */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-osteopenia/50 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-osteopenia" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Risk Factors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {riskFactors.map((factor, i) => (
              <motion.div
                key={factor.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="border-border shadow-xs h-full hover:shadow-card transition-shadow">
                  <CardContent className="pt-5">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{factor.icon}</span>
                      <div>
                        <p className="font-semibold text-sm text-foreground">
                          {factor.label}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                          {factor.desc}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Diet & Nutrition */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-normal/40 flex items-center justify-center">
              <Salad className="h-5 w-5 text-normal" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Diet & Nutrition
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {[
              {
                title: "Calcium",
                value: "1000–1200 mg/day",
                note: "For adults 50+, 1200 mg/day recommended",
                icon: "🥛",
              },
              {
                title: "Vitamin D",
                value: "600–800 IU/day",
                note: "Up to 2000 IU for those with deficiency",
                icon: "☀️",
              },
              {
                title: "Protein",
                value: "1.0–1.2 g/kg/day",
                note: "Adequate protein supports bone matrix synthesis",
                icon: "🥩",
              },
            ].map((n) => (
              <Card
                key={n.title}
                className="border-border shadow-card text-center"
              >
                <CardContent className="pt-6">
                  <span className="text-3xl">{n.icon}</span>
                  <p className="font-display text-xl font-bold text-foreground mt-3">
                    {n.value}
                  </p>
                  <p className="font-semibold text-sm text-primary mt-1">
                    {n.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {n.note}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-border shadow-card overflow-hidden">
            <CardHeader>
              <CardTitle className="font-display text-lg">
                Calcium & Vitamin D Content in Foods
              </CardTitle>
            </CardHeader>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead>Food (Serving Size)</TableHead>
                    <TableHead className="text-right">Calcium (mg)</TableHead>
                    <TableHead className="text-right">Vitamin D (IU)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {calciumFoodTable.map((item) => (
                    <TableRow key={item.food}>
                      <TableCell className="font-medium text-sm">
                        {item.food}
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={`font-semibold text-sm ${item.calcium >= 300 ? "text-normal" : "text-foreground"}`}
                        >
                          {item.calcium}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={`font-semibold text-sm ${item.vitD >= 100 ? "text-primary" : "text-muted-foreground"}`}
                        >
                          {item.vitD > 0 ? item.vitD : "—"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </motion.section>

        {/* Exercise */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Dumbbell className="h-5 w-5 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Exercise Recommendations
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {exerciseTypes.map((ex, i) => {
              const Icon = ex.icon;
              return (
                <motion.div
                  key={ex.type}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="h-full border-border shadow-card hover:shadow-card-hover transition-shadow">
                    <CardHeader className="pb-3">
                      <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center mb-2">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <CardTitle className="font-display text-base">
                        {ex.type}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                          Examples
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {ex.examples.map((e) => (
                            <span
                              key={e}
                              className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md"
                            >
                              {e}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-primary font-medium">
                          {ex.benefit}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded-md font-medium">
                          {ex.frequency}
                        </span>
                        <span className="text-muted-foreground">
                          {ex.intensity} intensity
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* Prevention Summary */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <CardTitle className="font-display text-xl flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Prevention Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Adequate calcium: 1000–1200 mg/day from food and supplements",
                  "Vitamin D: 600–2000 IU/day depending on blood levels",
                  "Regular weight-bearing exercise 30+ min, 5 days/week",
                  "Stop smoking — it directly reduces bone formation",
                  "Limit alcohol to ≤2 drinks/day",
                  "Fall prevention at home (non-slip mats, good lighting, grab bars)",
                  "Regular bone density screening from age 50+",
                  "Discuss medication if T-score ≤ −2.5 with your doctor",
                ].map((tip) => (
                  <div key={tip} className="flex items-start gap-2.5">
                    <ChevronRight className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    <span className="text-sm text-foreground">{tip}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-muted-foreground mb-4">
            Ready to assess your personal bone health risk?
          </p>
          <Button
            onClick={() => onNavigate("assessment")}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2"
          >
            Take Free Assessment
            <ChevronRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
