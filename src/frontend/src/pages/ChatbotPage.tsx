import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  Apple,
  Ban,
  Beef,
  Bot,
  ChevronDown,
  ChevronUp,
  CircleOff,
  Coffee,
  Dumbbell,
  Fish,
  Footprints,
  Layers,
  Leaf,
  MessageCircle,
  Milk,
  Pill,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Syringe,
  TestTube2,
  User,
  Waves,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Page } from "../App";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface Remedy {
  title: string;
  description: string;
  icon: string;
}

export interface RemedyCategory {
  category: string;
  remedies: Remedy[];
}

export interface ScanContext {
  scanType: "xray" | "ct" | "mri";
  classification: "Normal" | "Osteopenia" | "Osteoporosis";
  confidence: number;
  findings: string[];
  remedies: RemedyCategory[];
}

interface ChatbotPageProps {
  scanContext: ScanContext | null;
  onNavigate: (page: Page) => void;
}

// ─── Icon Map ─────────────────────────────────────────────────────────────────

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Apple,
  Sun,
  Beef,
  Dumbbell,
  Activity,
  ShieldCheck,
  Stethoscope,
  TestTube2,
  Milk,
  Leaf,
  Coffee,
  Footprints,
  ShieldAlert,
  Pill,
  Fish,
  CircleOff,
  Ban,
  Syringe,
  User,
};

// ─── General Bone Health Tips (shown when no scan context) ───────────────────

const GENERAL_TIPS: RemedyCategory[] = [
  {
    category: "Diet & Nutrition",
    remedies: [
      {
        title: "Calcium-Rich Foods",
        description:
          "Aim for 1000–1200 mg/day from dairy, leafy greens, fortified foods, and almonds.",
        icon: "Milk",
      },
      {
        title: "Vitamin D Daily",
        description:
          "600–800 IU/day via sunlight, fatty fish, or supplements to support calcium absorption.",
        icon: "Sun",
      },
      {
        title: "Adequate Protein",
        description:
          "0.8g/kg body weight daily supports bone matrix structure and muscle strength.",
        icon: "Beef",
      },
    ],
  },
  {
    category: "Exercise",
    remedies: [
      {
        title: "Weight-Bearing Exercise",
        description:
          "30 min/day of walking, jogging, dancing, or stair climbing stimulates bone remodeling.",
        icon: "Dumbbell",
      },
      {
        title: "Balance & Flexibility",
        description:
          "Yoga or tai chi reduces fall risk and improves neuromuscular coordination.",
        icon: "Activity",
      },
    ],
  },
  {
    category: "Screening & Monitoring",
    remedies: [
      {
        title: "DXA Scan Screening",
        description:
          "Women 65+ and men 70+ should have a DXA scan. Earlier if risk factors exist.",
        icon: "Stethoscope",
      },
      {
        title: "Annual Blood Tests",
        description:
          "Check vitamin D, calcium serum levels, and bone turnover markers annually.",
        icon: "TestTube2",
      },
    ],
  },
];

// ─── AI Response Engine ───────────────────────────────────────────────────────

function getBotResponse(message: string, context: ScanContext | null): string {
  const lower = message.toLowerCase();

  if (lower.match(/\b(hi|hello|hey|good morning|good evening)\b/)) {
    return context
      ? `Hello! I can see your ${context.scanType.toUpperCase()} scan showed **${context.classification}** with ${context.confidence}% confidence. I'm here to help you understand your results and answer any bone health questions. What would you like to know?`
      : "Hello! I'm your bone health AI assistant. I can answer questions about osteoporosis, bone density, diet, exercise, and treatments. How can I help you today?";
  }

  if (lower.match(/\b(result|scan|finding|classification|diagnosis)\b/)) {
    if (context) {
      return `Your ${context.scanType.toUpperCase()} scan classified your bone health as **${context.classification}** with **${context.confidence}% confidence**. The key findings were:\n\n${context.findings
        .slice(0, 2)
        .map((f, i) => `${i + 1}. ${f}`)
        .join(
          "\n",
        )}\n\nWould you like me to explain what any of these findings mean?`;
    }
    return "I don't have scan results loaded. You can go to the Scan page, perform a scan, and then click 'Open AI Chatbot' to share results with me.";
  }

  if (lower.match(/\b(calcium|dairy|milk|cheese|diet|nutrition|food|eat)\b/)) {
    const base =
      "**Calcium** is the primary mineral in bone tissue. Recommended intake:\n- Adults (19–50): **1000 mg/day**\n- Adults (51+): **1200 mg/day**\n\nTop food sources: low-fat dairy, sardines with bones, fortified plant milks, kale, broccoli, almonds, and tofu.";
    if (context?.classification === "Osteoporosis")
      return `${base}\n\nWith **Osteoporosis**, you should aim for 1200–1500 mg/day and discuss supplementation with your doctor.`;
    if (context?.classification === "Osteopenia")
      return `${base}\n\nWith **Osteopenia**, aim for 1200 mg/day and reduce caffeine and sodium which can leach calcium.`;
    return base;
  }

  if (lower.match(/\b(vitamin d|vit d|sunshine|sun|supplement)\b/)) {
    return "**Vitamin D** is essential for calcium absorption in the gut.\n\n- Recommended: **600–800 IU/day** (healthy adults)\n- With bone disease: **800–2000 IU/day** under supervision\n\nSources: sunlight (15–20 min/day), fatty fish (salmon, mackerel), egg yolks, fortified foods.\n\nDeficiency is very common — ask your doctor to test your serum 25-OH vitamin D levels.";
  }

  if (
    lower.match(
      /\b(exercise|workout|gym|walk|run|yoga|sport|physical|activity)\b/,
    )
  ) {
    const base =
      "**Exercise for bone health:**\n\n1. **Weight-bearing** (walking, jogging, dancing): stimulates bone remodeling\n2. **Resistance training** (weights, bands): increases bone and muscle strength\n3. **Balance exercises** (yoga, tai chi): reduces fall and fracture risk\n\nAim for at least **30 minutes most days**.";
    if (context?.classification === "Osteoporosis")
      return `${base}\n\n⚠️ With **Osteoporosis**, avoid high-impact activities. Work with a physiotherapist for a safe program.`;
    return base;
  }

  if (
    lower.match(
      /\b(medication|medicine|drug|pill|bisphosphonate|alendronate|treatment|therapy)\b/,
    )
  ) {
    return "**Common medications for bone disease:**\n\n- **Bisphosphonates** (Alendronate, Risedronate, Zoledronate): slow bone breakdown — first-line treatment\n- **Denosumab (Prolia)**: injection every 6 months, very effective\n- **Teriparatide**: anabolic — builds new bone, used for severe osteoporosis\n- **Romosozumab**: newest option, stimulates bone formation\n- **HRT / SERMs**: hormonal options for post-menopausal women\n\n⚠️ All medications require a doctor's prescription. Never self-medicate.";
  }

  if (lower.match(/\b(fracture|break|broken|crack|collapse|fall)\b/)) {
    return "**Fracture risk with bone disease:**\n\nCommon fracture sites: hip, spine (vertebral), wrist.\n\n**Prevention strategies:**\n- Improve bone density with calcium + vitamin D\n- Strengthen muscles to protect bones\n- Fall-proof your home: remove rugs, add grab bars, improve lighting\n- Consider hip protectors if at high risk\n\nA **hip fracture** in an elderly person is a serious medical event — prevention is far better than treatment.";
  }

  if (
    lower.match(/\b(t.?score|dxa|dexa|bone density scan|bmd|mineral density)\b/)
  ) {
    return "**Understanding T-scores (DXA scan):**\n\n- **≥ -1.0**: Normal bone density\n- **-1.0 to -2.5**: Osteopenia (low bone mass)\n- **≤ -2.5**: Osteoporosis\n- **≤ -2.5 with fracture**: Severe osteoporosis\n\nThe T-score compares your bone density to that of a healthy young adult. A DXA scan is the gold standard for measuring bone density and is typically recommended for women over 65 and men over 70.";
  }

  if (lower.match(/\b(osteoporosis|osteo)\b/)) {
    return "**Osteoporosis** is a condition where bones become porous and brittle due to loss of density.\n\n**Key facts:**\n- Affects ~200 million people worldwide\n- Often called the 'silent disease' — no symptoms until a fracture occurs\n- Risk factors: age, female gender, low estrogen, family history, smoking, low calcium intake\n\n**Treatable and preventable** with lifestyle changes and medications. Early detection through DXA scanning is key.";
  }

  if (lower.match(/\b(osteopenia)\b/)) {
    return "**Osteopenia** means your bone density is below the normal range but not yet low enough to be classified as osteoporosis.\n\n- Think of it as a warning stage — a call to action\n- ~54 million Americans have osteopenia\n- With intervention, it can be reversed or progression halted\n\n**Action steps:** increase calcium + vitamin D, start weight-bearing exercise, repeat DXA in 1–2 years, discuss preventive medication if risk factors are high.";
  }

  if (lower.match(/\b(thank|thanks|bye|goodbye|great|helpful|appreciate)\b/)) {
    return "You're welcome! Remember, bone health is a long-term commitment — small daily habits make a big difference. Feel free to ask me anything anytime. Take care of your bones! 🦴";
  }

  if (
    lower.match(
      /\b(remedy|remedies|treatment|cure|help|what should|what can)\b/,
    )
  ) {
    if (context) {
      const cats = context.remedies.map((c) => c.category).join(", ");
      return `Based on your **${context.classification}** result, I've prepared personalized remedies in the panel above covering: ${cats}. Each category has specific recommendations tailored to your diagnosis. Would you like me to explain any of these in detail?`;
    }
    return "I can provide bone health remedies once you share your scan results with me. Go to the Scan page, perform a scan, then click 'Open AI Chatbot' to bring your results here.";
  }

  return "That's a great question about bone health. I can help with topics like:\n\n- Scan results interpretation\n- Calcium and vitamin D needs\n- Exercise for bone health\n- Medications and treatments\n- T-scores and DXA scans\n- Fracture prevention\n- Osteoporosis vs Osteopenia\n- Treatment remedies\n\nCould you rephrase your question, or ask me about one of these topics?";
}

// ─── Format message text with markdown-like bold ────────────────────────────

function formatMessageText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, lineIdx) => {
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      // biome-ignore lint/suspicious/noArrayIndexKey: line and part positions are stable within a single message
      <span key={lineIdx}>
        {parts.map((part, i) =>
          i % 2 === 1 ? (
            // biome-ignore lint/suspicious/noArrayIndexKey: split parts are positionally stable
            <strong key={i} className="font-semibold text-foreground">
              {part}
            </strong>
          ) : (
            // biome-ignore lint/suspicious/noArrayIndexKey: split parts are positionally stable
            <span key={i}>{part}</span>
          ),
        )}
        {lineIdx < lines.length - 1 && <br />}
      </span>
    );
  });
}

// ─── Scan type icon map ───────────────────────────────────────────────────────

const SCAN_TYPE_ICONS: Record<
  string,
  React.ComponentType<{ className?: string }>
> = {
  xray: Zap,
  ct: Layers,
  mri: Waves,
};

const SCAN_TYPE_LABELS: Record<string, string> = {
  xray: "X-Ray",
  ct: "CT Scan",
  mri: "MRI Scan",
};

// ─── Classification colors ────────────────────────────────────────────────────

const CLASS_CONFIG = {
  Normal: {
    badge: "bg-primary/15 text-primary border border-primary/30",
    panel: "border-primary/25 bg-primary/5",
    header: "text-primary",
  },
  Osteopenia: {
    badge: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",
    panel: "border-yellow-500/25 bg-yellow-500/5",
    header: "text-yellow-400",
  },
  Osteoporosis: {
    badge: "bg-red-500/15 text-red-400 border border-red-500/30",
    panel: "border-red-500/25 bg-red-500/5",
    header: "text-red-400",
  },
};

// ─── Message type ─────────────────────────────────────────────────────────────

interface Message {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: Date;
}

const QUICK_QUESTIONS = [
  "What do my results mean?",
  "What should I eat?",
  "What exercise is safe?",
  "What medications help?",
];

// ─── ChatbotPage ──────────────────────────────────────────────────────────────

export default function ChatbotPage({
  scanContext,
  onNavigate,
}: ChatbotPageProps) {
  const [messages, setMessages] = useState<Message[]>(() => {
    const greeting: Message = {
      id: "init",
      role: "ai",
      timestamp: new Date(),
      text: scanContext
        ? `Hello! I've received your **${SCAN_TYPE_LABELS[scanContext.scanType]}** scan results showing **${scanContext.classification}** with **${scanContext.confidence}%** confidence.\n\nI've prepared personalized remedies above based on your diagnosis. I'm also here to answer any questions you have about your bone health, treatment options, diet, or exercise. What would you like to know?`
        : "Hello! I'm your bone health AI assistant. I can answer questions about osteoporosis, bone density, diet, exercise, and treatment options.\n\nYou can also go to the **Scan page**, upload a bone scan, and click 'Open AI Chatbot' to share your results with me for personalized advice. How can I help you today?",
    };
    return [greeting];
  });

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [remediesOpen, setRemediesOpen] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const remedies = scanContext?.remedies ?? GENERAL_TIPS;
  const classConfig = scanContext
    ? CLASS_CONFIG[scanContext.classification]
    : null;

  // Auto-scroll to bottom on new messages — messages/isTyping are intentional triggers
  // biome-ignore lint/correctness/useExhaustiveDependencies: messages and isTyping are intentional scroll triggers
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(
      () => {
        const aiResponse = getBotResponse(trimmed, scanContext);
        const aiMsg: Message = {
          id: `ai-${Date.now()}`,
          role: "ai",
          text: aiResponse,
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      },
      600 + Math.random() * 400,
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const formatTime = (date: Date) =>
    date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 sm:px-6 py-8 max-w-5xl">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shadow-glow">
            <Bot className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              AI Bone Health Assistant
            </h1>
            <p className="text-sm text-muted-foreground">
              Personalized guidance based on your scan results
            </p>
          </div>
          {scanContext && (
            <div className="ml-auto flex items-center gap-2">
              {(() => {
                const ScanIcon = SCAN_TYPE_ICONS[scanContext.scanType];
                return <ScanIcon className="h-4 w-4 text-muted-foreground" />;
              })()}
              <Badge className={classConfig?.badge}>
                {scanContext.classification}
              </Badge>
              <span className="text-xs text-muted-foreground hidden sm:inline">
                {scanContext.confidence}% confidence
              </span>
            </div>
          )}
        </motion.div>

        {/* Remedies Panel */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
          data-ocid="chatbot.remedies_panel"
        >
          <Card
            className={`border ${scanContext ? classConfig?.panel : "border-border bg-card"}`}
          >
            <CardHeader className="pb-3 pt-4 px-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles
                    className={`h-4 w-4 ${scanContext ? classConfig?.header : "text-primary"}`}
                  />
                  <CardTitle
                    className={`text-base font-semibold ${scanContext ? classConfig?.header : "text-foreground"}`}
                  >
                    {scanContext
                      ? `Recommended Remedies for ${scanContext.classification}`
                      : "General Bone Health Tips"}
                  </CardTitle>
                </div>
                <button
                  type="button"
                  onClick={() => setRemediesOpen((v) => !v)}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded-lg hover:bg-muted"
                >
                  {remediesOpen ? (
                    <>
                      <ChevronUp className="h-3.5 w-3.5" />
                      Collapse
                    </>
                  ) : (
                    <>
                      <ChevronDown className="h-3.5 w-3.5" />
                      Expand
                    </>
                  )}
                </button>
              </div>
            </CardHeader>

            <AnimatePresence initial={false}>
              {remediesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <CardContent className="px-5 pb-5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {remedies.map((cat) => (
                        <div key={cat.category}>
                          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">
                            {cat.category}
                          </p>
                          <div className="space-y-2.5">
                            {cat.remedies.map((remedy) => {
                              const RemedyIcon =
                                ICON_MAP[remedy.icon] ?? Activity;
                              return (
                                <div
                                  key={remedy.title}
                                  className="flex items-start gap-2.5 rounded-lg p-2.5 bg-background/70 border border-border/50 hover:border-border transition-colors"
                                >
                                  <div
                                    className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${scanContext ? classConfig?.badge : "bg-primary/10 text-primary"}`}
                                  >
                                    <RemedyIcon className="h-3.5 w-3.5" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold text-foreground leading-tight">
                                      {remedy.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                                      {remedy.description}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </motion.div>

        {/* Chat Interface */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
        >
          <Card
            className="border-border shadow-card flex flex-col"
            style={{ height: "520px" }}
          >
            {/* Chat header */}
            <div className="flex items-center gap-3 px-5 py-3.5 border-b border-border shrink-0 bg-[oklch(0.10_0.01_145)]">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <Bot className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  OsteoDetect AI
                </p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary inline-block animate-pulse" />
                  Online — Bone health specialist
                </p>
              </div>
              {!scanContext && (
                <button
                  type="button"
                  onClick={() => onNavigate("scan")}
                  data-ocid="chatbot.link"
                  className="ml-auto text-xs text-primary hover:text-primary/80 font-medium flex items-center gap-1 hover:underline"
                >
                  <Zap className="h-3 w-3" />
                  Run a scan first
                </button>
              )}
            </div>

            {/* Scan context banner */}
            {scanContext && (
              <div
                className={`px-5 py-2.5 border-b border-border shrink-0 flex items-center gap-3 ${classConfig?.panel}`}
              >
                {(() => {
                  const ScanIcon = SCAN_TYPE_ICONS[scanContext.scanType];
                  return (
                    <ScanIcon
                      className={`h-4 w-4 shrink-0 ${classConfig?.header}`}
                    />
                  );
                })()}
                <p className="text-xs text-foreground/80">
                  Scan context loaded:{" "}
                  <span className="font-semibold">
                    {SCAN_TYPE_LABELS[scanContext.scanType]}
                  </span>{" "}
                  →{" "}
                  <span className={`font-semibold ${classConfig?.header}`}>
                    {scanContext.classification}
                  </span>{" "}
                  ({scanContext.confidence}% confidence)
                </p>
              </div>
            )}

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-5 py-4 space-y-4 custom-scroll"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {/* Avatar */}
                    <div
                      className={`h-8 w-8 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                        msg.role === "ai"
                          ? "bg-primary text-primary-foreground"
                          : "bg-[oklch(0.22_0.02_145)] text-foreground border border-border"
                      }`}
                    >
                      {msg.role === "ai" ? (
                        <Bot className="h-4 w-4" />
                      ) : (
                        <User className="h-4 w-4" />
                      )}
                    </div>

                    {/* Bubble */}
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        msg.role === "ai"
                          ? "bg-[oklch(0.14_0.01_145)] text-foreground rounded-tl-sm border border-border"
                          : "bg-primary text-primary-foreground rounded-tr-sm"
                      }`}
                    >
                      <div>{formatMessageText(msg.text)}</div>
                      <p
                        className={`text-xs mt-1.5 ${
                          msg.role === "ai"
                            ? "text-muted-foreground"
                            : "text-primary-foreground/60"
                        }`}
                      >
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex gap-3"
                    data-ocid="chatbot.loading_state"
                  >
                    <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                      <Bot className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <div className="bg-[oklch(0.14_0.01_145)] border border-border rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="h-1.5 w-1.5 rounded-full bg-primary/60 animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick questions */}
            <div className="px-5 pt-3 pb-2 shrink-0 flex gap-2 overflow-x-auto">
              {QUICK_QUESTIONS.map((q, i) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  data-ocid={
                    `chatbot.quick_question.${i + 1}` as `chatbot.quick_question.${1 | 2 | 3 | 4}`
                  }
                  disabled={isTyping}
                  className="shrink-0 text-xs px-3 py-1.5 rounded-full border border-border bg-[oklch(0.13_0.01_145)] text-muted-foreground hover:text-primary hover:bg-primary/10 hover:border-primary/40 transition-all disabled:opacity-40"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input area */}
            <div className="px-5 pb-4 pt-1 shrink-0 border-t border-border">
              <div className="flex gap-2 items-end pt-3">
                <Textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about your bone health..."
                  rows={1}
                  data-ocid="chatbot.input"
                  className="resize-none min-h-[40px] max-h-[120px] text-sm border-border bg-[oklch(0.13_0.01_145)] focus-visible:ring-primary/50 flex-1"
                  style={{ fieldSizing: "content" } as React.CSSProperties}
                />
                <Button
                  onClick={() => sendMessage(input)}
                  disabled={!input.trim() || isTyping}
                  data-ocid="chatbot.send_button"
                  className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground h-10 px-4 shrink-0 shadow-glow-sm"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">Send</span>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Press Enter to send · Shift+Enter for new line
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Footer note */}
        <p className="text-xs text-center text-muted-foreground mt-4">
          ⚕️ This AI assistant is for educational purposes only. Always consult a
          qualified medical professional for diagnosis and treatment.
        </p>
      </div>
    </div>
  );
}
