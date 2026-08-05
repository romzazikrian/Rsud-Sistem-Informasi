import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface Props {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: Props) {
  return (
    <Card className="shadow-sm hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6 flex justify-between items-center">

        <div>

          <p className="text-gray-500">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

        </div>

        <div
          className={`${color} p-4 rounded-xl text-white`}
        >
          <Icon size={28} />
        </div>

      </CardContent>
    </Card>
  );
}