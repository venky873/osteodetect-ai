import { AlertOctagon, AlertTriangle, CheckCircle } from "lucide-react";

interface ClassificationBadgeProps {
  classification: string;
  size?: "sm" | "md" | "lg";
}

export default function ClassificationBadge({
  classification,
  size = "md",
}: ClassificationBadgeProps) {
  const cls = classification.toLowerCase();

  const config = {
    normal: {
      label: "Normal",
      icon: CheckCircle,
      className: "badge-normal",
    },
    osteopenia: {
      label: "Osteopenia",
      icon: AlertTriangle,
      className: "badge-osteopenia",
    },
    osteoporosis: {
      label: "Osteoporosis",
      icon: AlertOctagon,
      className: "badge-osteoporosis",
    },
  };

  const match =
    cls.includes("osteoporosis") && !cls.includes("osteopenia")
      ? config.osteoporosis
      : cls.includes("osteopenia")
        ? config.osteopenia
        : config.normal;

  const Icon = match.icon;

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5 gap-1",
    md: "text-sm px-3 py-1 gap-1.5",
    lg: "text-base px-4 py-2 gap-2",
  };

  const iconSize = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${match.className} ${sizeClasses[size]}`}
    >
      <Icon className={iconSize[size]} />
      {match.label}
    </span>
  );
}
