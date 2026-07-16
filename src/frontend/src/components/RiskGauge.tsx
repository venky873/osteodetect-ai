import { motion } from "motion/react";

interface RiskGaugeProps {
  score: number; // 0-100
  label?: string;
  size?: number;
}

export default function RiskGauge({
  score,
  label = "Risk Score",
  size = 180,
}: RiskGaugeProps) {
  const clampedScore = Math.max(0, Math.min(100, score));
  const radius = (size - 20) / 2;
  const circumference = Math.PI * radius; // half circle
  const strokeDashoffset = circumference - (clampedScore / 100) * circumference;

  // Color based on score
  const getColor = (s: number) => {
    if (s < 35) return "oklch(0.82 0.18 145)"; // green - normal
    if (s < 65) return "oklch(0.78 0.17 70)"; // amber - osteopenia
    return "oklch(0.65 0.22 22)"; // red - osteoporosis
  };

  const color = getColor(clampedScore);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size / 2 + 20 }}>
        <svg
          width={size}
          height={size / 2 + 20}
          viewBox={`0 0 ${size} ${size / 2 + 20}`}
          role="img"
          aria-label={`${label}: ${Math.round(clampedScore)}%`}
        >
          {/* Background arc */}
          <path
            d={`M 10 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2}`}
            fill="none"
            stroke="oklch(0.18 0.015 145)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          {/* Colored progress arc */}
          <motion.path
            d={`M 10 ${size / 2} A ${radius} ${radius} 0 0 1 ${size - 10} ${size / 2}`}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          {/* Score text */}
          <text
            x={size / 2}
            y={size / 2 - 4}
            textAnchor="middle"
            fontSize="28"
            fontWeight="700"
            fontFamily="Bricolage Grotesque, system-ui, sans-serif"
            fill="oklch(0.95 0.01 145)"
          >
            {Math.round(clampedScore)}%
          </text>
          {/* Label */}
          <text
            x={size / 2}
            y={size / 2 + 16}
            textAnchor="middle"
            fontSize="11"
            fontFamily="Figtree, system-ui, sans-serif"
            fill="oklch(0.6 0.04 145)"
          >
            {label}
          </text>
          {/* Min/Max labels */}
          <text
            x="4"
            y={size / 2 + 18}
            fontSize="10"
            fill="oklch(0.55 0.03 145)"
            fontFamily="Figtree, sans-serif"
          >
            0
          </text>
          <text
            x={size - 16}
            y={size / 2 + 18}
            fontSize="10"
            fill="oklch(0.55 0.03 145)"
            fontFamily="Figtree, sans-serif"
          >
            100
          </text>
        </svg>
      </div>
      <div className="flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-normal inline-block" />
          Low (0–35%)
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-osteopenia inline-block" />
          Med (35–65%)
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-osteoporosis inline-block" />
          High (65–100%)
        </span>
      </div>
    </div>
  );
}
