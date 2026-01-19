"use client";

import { LucideIcon } from "lucide-react";
import { cn, formatNumber, formatPercentage } from "@/lib/utils";
import Link from "next/link";

interface StatsCardProps {
  title: string;
  value: number;
  isPercentage?: boolean;
  trend?: {
    value: number;
    direction: "up" | "down";
  };
  icon: LucideIcon;
  color: "blue" | "purple" | "orange" | "pink" | "teal" | "amber";
  href?: string;
}

const colorStyles = {
  blue: "from-blue-500 to-blue-700",
  purple: "from-purple-500 to-purple-700",
  orange: "from-orange-500 to-orange-700",
  pink: "from-pink-500 to-pink-700",
  teal: "from-teal-500 to-teal-700",
  amber: "from-amber-500 to-amber-700",
};

export function StatsCard({
  title,
  value,
  isPercentage = false,
  trend,
  icon: Icon,
  color,
  href,
}: StatsCardProps) {
  const content = (
    <div
      className={cn(
        "stats-card bg-gradient-to-br h-[140px] flex flex-col justify-between",
        colorStyles[color]
      )}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-white/90">{title}</p>
          <h3 className="mt-2 text-4xl font-extrabold">
            {isPercentage ? formatPercentage(value) : formatNumber(value)}
          </h3>
        </div>
        <div className="rounded-xl bg-white/10 p-3">
          <Icon className="h-8 w-8" />
        </div>
      </div>
      <div className="h-6">
        {trend && (
          <div className="flex items-center gap-1 text-sm text-white/80">
            <span>
              {trend.direction === "up" ? "↑" : "↓"} {trend.value}%
            </span>
            <span className="text-white/60">vs last period</span>
          </div>
        )}
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
