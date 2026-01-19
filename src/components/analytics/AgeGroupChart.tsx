"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AgeGroupChartData } from "@/lib/types";

interface AgeGroupChartProps {
  data: AgeGroupChartData[];
}

export function AgeGroupChart({ data }: AgeGroupChartProps) {
  return (
    <Card className="chart-container">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold text-dark">
          Age Group Distribution by Country
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis
                dataKey="name"
                tick={{ fill: "#6B7280", fontSize: 12 }}
                tickLine={{ stroke: "#E5E7EB" }}
              />
              <YAxis
                tick={{ fill: "#6B7280", fontSize: 12 }}
                tickLine={{ stroke: "#E5E7EB" }}
                tickFormatter={(value) =>
                  value >= 1000 ? `${(value / 1000).toFixed(0)}k` : value
                }
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #E5E7EB",
                  borderRadius: "8px",
                  boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                }}
                formatter={(value: number) => [value.toLocaleString(), ""]}
              />
              <Legend />
              <Bar
                dataKey="kenya"
                name="🇰🇪 Kenya"
                fill="#61A534"
                stackId="a"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="senegal"
                name="🇸🇳 Senegal"
                fill="#F97316"
                stackId="a"
                radius={[0, 0, 0, 0]}
              />
              <Bar
                dataKey="ethiopia"
                name="🇪🇹 Ethiopia"
                fill="#2563EB"
                stackId="a"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
