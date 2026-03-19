import { PulseCategory } from "@/types/pulse";

const config: Record<
  PulseCategory,
  { label: string; className: string }
> = {
  update: {
    label: "Update",
    className: "bg-blue-900/60 text-blue-300 border border-blue-800/50",
  },
  question: {
    label: "Question",
    className: "bg-yellow-900/60 text-yellow-300 border border-yellow-800/50",
  },
  milestone: {
    label: "Milestone",
    className: "bg-green-900/60 text-green-300 border border-green-800/50",
  },
  alert: {
    label: "Alert",
    className: "bg-red-900/60 text-red-300 border border-red-800/50",
  },
};

export default function CategoryBadge({ category }: { category: PulseCategory }) {
  const { label, className } = config[category];
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}
