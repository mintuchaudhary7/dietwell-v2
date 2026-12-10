import React from "react";

type InfoChipProps = {
  icon: React.ElementType;
  label: string;
  value: string | number;
  unit?: string;
  gradient: string;
};

export default function InfoChip({
  icon: Icon,
  label,
  value,
  unit,
  gradient,
}: InfoChipProps) {
  return (
    <div className="flex items-center gap-3 p-4 bg-white rounded-lg border border-emerald-100">
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${gradient}`}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div>
        <p className="text-sm text-foreground/60">{label}</p>
        <p className="font-medium">
          {value} {unit}
        </p>
      </div>
    </div>
  );
}