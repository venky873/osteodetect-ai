import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  CheckCircle,
  ChevronRight,
  Heart,
  Lightbulb,
  Shield,
  Stethoscope,
  TrendingUp,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import type { Page } from "../App";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const educationCards = [
  {
    icon: BookOpen,
    title: "What is Osteoporosis?",
    color: "text-primary",
    bgColor: "bg-primary/8",
    description:
      "Osteoporosis is a bone disease where decreased bone density and quality leads to fragile bones prone to fractures. It often has no symptoms until a fracture occurs — earning the name 'the silent disease.'",
    stat: "200M+",
    statLabel: "people affected worldwide",
  },
  {
    icon: AlertTriangle,
    title: "Key Risk Factors",
    color: "text-osteopenia",
    bgColor: "bg-osteopenia",
    description:
      "Major risk factors include age (50+), female gender, low BMI, family history, vitamin D deficiency, low calcium intake, smoking, excessive alcohol, and sedentary lifestyle.",
    stat: "1 in 3",
    statLabel: "women over 50 affected",
  },
  {
    icon: Lightbulb,
    title: "Prevention Tips",
    color: "text-normal",
    bgColor: "bg-normal",
    description:
      "Prevention starts early: adequate calcium (1000–1200mg/day), vitamin D (600–800 IU/day), regular weight-bearing exercise, no smoking, moderate alcohol, and regular bone density screenings after age 50.",
    stat: "80%",
    statLabel: "of fractures are preventable",
  },
];

const stats = [
  { value: "93%", label: "Detection Accuracy", icon: Activity },
  { value: "<30s", label: "Assessment Time", icon: TrendingUp },
  { value: "FREE", label: "For All Users", icon: Heart },
  { value: "24/7", label: "Always Available", icon: Shield },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden mesh-bg">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute top-1/2 -left-32 h-64 w-64 rounded-full bg-primary/6 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-96 -translate-x-1/2 bg-primary/4 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary border border-primary/25 shadow-glow-sm">
                  <Activity className="h-3.5 w-3.5" />
                  AI-Powered Bone Health Analysis
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-foreground"
              >
                Detect Osteoporosis{" "}
                <span className="relative">
                  <span className="text-primary">Early</span>
                  <span className="absolute -bottom-1 left-0 right-0 h-1 bg-primary/30 rounded-full" />
                </span>{" "}
                <br className="hidden sm:block" />
                with AI Precision
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="text-lg text-muted-foreground leading-relaxed max-w-lg"
              >
                Our AI analyzes your bone health data — BMI, vitamin D, calcium,
                T-score, and lifestyle factors — to give you an accurate
                osteoporosis risk assessment in seconds.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-3"
              >
                <Button
                  onClick={() => onNavigate("assessment")}
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow gap-2 text-base"
                >
                  <User className="h-4 w-4" />
                  Patient Assessment
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => onNavigate("chatbot")}
                  size="lg"
                  variant="outline"
                  className="border-primary/30 text-primary hover:bg-primary/8 gap-2 text-base"
                >
                  <Stethoscope className="h-4 w-4" />
                  AI Chatbot
                </Button>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <CheckCircle className="h-4 w-4 text-normal" />
                No lab visit required — uses clinical indicators you know
              </motion.div>
            </motion.div>

            {/* Right: Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-card-hover bg-gradient-to-br from-primary/10 via-primary/5 to-transparent min-h-[300px] flex items-center justify-center">
                <div className="text-center p-8">
                  <Activity className="h-16 w-16 text-primary/30 mx-auto mb-4" />
                  <p className="text-lg font-display font-bold text-primary/60">
                    AI Bone Scan Analysis
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Upload your scan for instant results
                  </p>
                </div>
                {/* Overlay cards */}
                <div className="absolute bottom-4 left-4 glass-card rounded-xl px-4 py-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-normal/20 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-normal" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      Analysis Complete
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Normal bone density detected
                    </p>
                  </div>
                </div>
                <div className="absolute top-4 right-4 glass-card rounded-xl px-3 py-2">
                  <p className="text-xs font-bold text-foreground">
                    Risk Score
                  </p>
                  <p className="text-xl font-display font-bold text-normal">
                    23%
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-y border-primary/20 bg-[oklch(0.10_0.015_145)]">
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-1.5 text-center"
              >
                <Icon className="h-5 w-5 text-primary/70" />
                <span className="font-display text-2xl font-bold text-primary">
                  {value}
                </span>
                <span className="text-xs text-muted-foreground">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Cards */}
      <section className="container mx-auto px-4 sm:px-6 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Bone Health Education
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Understanding osteoporosis is the first step to prevention and early
            treatment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -4 }}
              >
                <Card className="h-full border-border shadow-card hover:shadow-card-hover transition-shadow duration-300">
                  <CardHeader className="pb-3">
                    <div
                      className={`h-12 w-12 rounded-xl flex items-center justify-center mb-3 ${card.bgColor}`}
                    >
                      <Icon className={`h-6 w-6 ${card.color}`} />
                    </div>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="font-display text-xl">
                        {card.title}
                      </CardTitle>
                      <div className="text-right shrink-0">
                        <p className="font-display text-xl font-bold text-foreground">
                          {card.stat}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {card.statLabel}
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {card.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <Button
            variant="ghost"
            onClick={() => onNavigate("education")}
            className="text-primary hover:text-primary hover:bg-primary/8 gap-2"
          >
            Learn More About Bone Health
            <ChevronRight className="h-4 w-4" />
          </Button>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="bg-[oklch(0.10_0.015_145)] border-y border-primary/15 py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Ready to Check Your Bone Health?
            </h2>
            <p className="text-muted-foreground mb-8">
              Take our comprehensive 4-step assessment — it only takes 2 minutes
              and could help you catch osteoporosis years before symptoms
              appear.
            </p>
            <Button
              onClick={() => onNavigate("assessment")}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-glow gap-2 text-base px-8"
            >
              Start Free Assessment
              <ChevronRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-[oklch(0.09_0.006_145)] py-8">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <span className="font-display font-semibold text-foreground">
                OsteoDetect AI
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              For educational purposes. Always consult a healthcare professional
              for medical decisions.
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground transition-colors"
              >
                Built with ♥ using caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
