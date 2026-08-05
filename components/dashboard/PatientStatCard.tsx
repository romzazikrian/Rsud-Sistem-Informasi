import { LucideIcon } from "lucide-react";

interface PatientStatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
}

export default function PatientStatCard({
  title,
  value,
  icon: Icon,
  color,
}: PatientStatCardProps) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>
        </div>

        <div
          className={`${color} flex h-14 w-14 items-center justify-center rounded-xl`}
        >
          <Icon className="h-7 w-7 text-white" />
        </div>
      </div>
    </div>
  );
}