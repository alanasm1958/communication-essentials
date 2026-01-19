"use client";

import { useState } from "react";
import {
  Users,
  GraduationCap,
  Building2,
  UserCheck,
  Handshake,
  Rocket,
} from "lucide-react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { CountryBarChart } from "@/components/analytics/CountryBarChart";
import { GenderDonutChart } from "@/components/analytics/GenderDonutChart";
import { CompletionLineChart } from "@/components/analytics/CompletionLineChart";
import { AgeGroupChart } from "@/components/analytics/AgeGroupChart";
import {
  dashboardStats,
  countryChartData,
  genderChartData,
  completionChartData,
  ageGroupChartData,
} from "@/lib/mockData";

export default function DashboardPage() {
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedGender, setSelectedGender] = useState("all");
  const [selectedAgeGroup, setSelectedAgeGroup] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const clearFilters = () => {
    setSelectedCountry("all");
    setSelectedGender("all");
    setSelectedAgeGroup("all");
    setSelectedStatus("all");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Bar */}
        <div className="mb-8">
          <FilterBar
            selectedCountry={selectedCountry}
            selectedGender={selectedGender}
            selectedAgeGroup={selectedAgeGroup}
            selectedStatus={selectedStatus}
            onCountryChange={setSelectedCountry}
            onGenderChange={setSelectedGender}
            onAgeGroupChange={setSelectedAgeGroup}
            onStatusChange={setSelectedStatus}
            onClearFilters={clearFilters}
          />
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatsCard
            title="Total Youth Trained"
            value={dashboardStats.totalYouth}
            icon={Users}
            color="blue"
            trend={{ value: 15, direction: "up" }}
            href="/youth"
          />
          <StatsCard
            title="Master Trainers"
            value={dashboardStats.totalTrainers}
            icon={GraduationCap}
            color="purple"
            href="/trainers"
          />
          <StatsCard
            title="Partner Universities"
            value={dashboardStats.totalUniversities}
            icon={Building2}
            color="orange"
            href="/partners"
          />
          <StatsCard
            title="Female Participation"
            value={dashboardStats.femalePercentage}
            isPercentage
            icon={UserCheck}
            color="pink"
          />
          <StatsCard
            title="Total Partners"
            value={dashboardStats.totalPartners}
            icon={Handshake}
            color="teal"
            href="/partners"
          />
          <StatsCard
            title="AI Projects Launched"
            value={dashboardStats.totalProjects}
            icon={Rocket}
            color="amber"
            trend={{ value: 23, direction: "up" }}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CountryBarChart data={countryChartData} />
          <GenderDonutChart data={genderChartData} />
          <CompletionLineChart data={completionChartData} />
          <AgeGroupChart data={ageGroupChartData} />
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Communication Essentials • AI for Future Builders •{" "}
            {new Date().getFullYear()}
          </p>
          <p className="mt-1">
            Empowering African youth with AI skills for sustainable development
          </p>
        </footer>
      </main>
    </div>
  );
}
