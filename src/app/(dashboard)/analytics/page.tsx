"use client";

import { BarChart3, TrendingUp, Users, Target, Briefcase, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CountryBarChart } from "@/components/analytics/CountryBarChart";
import { GenderDonutChart } from "@/components/analytics/GenderDonutChart";
import { CompletionLineChart } from "@/components/analytics/CompletionLineChart";
import { AgeGroupChart } from "@/components/analytics/AgeGroupChart";
import {
  countryChartData,
  genderChartData,
  completionChartData,
  ageGroupChartData,
  impactMetrics,
} from "@/lib/mockData";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
              <p className="text-sm text-gray-500">
                Comprehensive insights and impact metrics
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Impact Metrics */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-oxfam-green" />
            Impact Metrics (6 Months Post-Training)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Briefcase className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                <p className="text-2xl font-bold text-gray-900">
                  {impactMetrics.employedFullTime.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Employed Full-time</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Briefcase className="w-8 h-8 mx-auto mb-2 text-green-500" />
                <p className="text-2xl font-bold text-gray-900">
                  {impactMetrics.employedPartTime.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Employed Part-time</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                <p className="text-2xl font-bold text-gray-900">
                  {impactMetrics.selfEmployed.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Self-Employed</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Award className="w-8 h-8 mx-auto mb-2 text-amber-500" />
                <p className="text-2xl font-bold text-gray-900">
                  {impactMetrics.furtherEducation.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">Further Education</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <BarChart3 className="w-8 h-8 mx-auto mb-2 text-pink-500" />
                <p className="text-2xl font-bold text-gray-900">
                  {impactMetrics.aiProjectsLaunched}
                </p>
                <p className="text-xs text-gray-500">AI Projects</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-teal-500" />
                <p className="text-2xl font-bold text-gray-900">
                  {impactMetrics.startupsFound}
                </p>
                <p className="text-xs text-gray-500">Startups Founded</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Social Impact */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-oxfam-green" />
            Social Impact - Indirect Beneficiaries
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-green-500 to-green-700 text-white">
              <CardContent className="p-4">
                <p className="text-3xl font-bold">{impactMetrics.farmersReached.toLocaleString()}+</p>
                <p className="text-sm text-white/80">Farmers reached via AgriTech</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-500 to-blue-700 text-white">
              <CardContent className="p-4">
                <p className="text-3xl font-bold">{impactMetrics.studentsUsingAITools.toLocaleString()}+</p>
                <p className="text-sm text-white/80">Students using AI tools</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-purple-500 to-purple-700 text-white">
              <CardContent className="p-4">
                <p className="text-3xl font-bold">2,950+</p>
                <p className="text-sm text-white/80">Patients via health diagnostics</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-orange-500 to-orange-700 text-white">
              <CardContent className="p-4">
                <p className="text-3xl font-bold">3,200+</p>
                <p className="text-sm text-white/80">Micro-entrepreneurs using fintech</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CountryBarChart data={countryChartData} />
          <GenderDonutChart data={genderChartData} />
          <CompletionLineChart data={completionChartData} />
          <AgeGroupChart data={ageGroupChartData} />
        </div>

        {/* Project Status */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            AI Projects by Sector (487 Total)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { sector: "Agriculture", count: 135, percent: 28, color: "bg-green-500" },
              { sector: "Healthcare", count: 97, percent: 20, color: "bg-red-500" },
              { sector: "Education", count: 92, percent: 19, color: "bg-blue-500" },
              { sector: "Financial", count: 73, percent: 15, color: "bg-yellow-500" },
              { sector: "Environment", count: 48, percent: 10, color: "bg-teal-500" },
              { sector: "Other", count: 42, percent: 8, color: "bg-gray-500" },
            ].map((item) => (
              <Card key={item.sector}>
                <CardContent className="p-4">
                  <div className={`w-3 h-3 rounded-full ${item.color} mb-2`} />
                  <p className="text-lg font-bold text-gray-900">{item.count}</p>
                  <p className="text-xs text-gray-500">{item.sector}</p>
                  <p className="text-xs text-gray-400">{item.percent}%</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
