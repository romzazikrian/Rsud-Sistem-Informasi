"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { month: "Jan", pasien: 120 },
  { month: "Feb", pasien: 180 },
  { month: "Mar", pasien: 150 },
  { month: "Apr", pasien: 220 },
  { month: "Mei", pasien: 260 },
  { month: "Jun", pasien: 300 },
  { month: "Jul", pasien: 280 },
  { month: "Ags", pasien: 340 },
];

export default function PatientChart() {
  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle>Grafik Kunjungan Pasien</CardTitle>
      </CardHeader>

      <CardContent>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="pasien"
              stroke="#0F766E"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}