"use client";

import { useState, useMemo } from "react";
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
  countryChartData as baseCountryData,
  genderChartData as baseGenderData,
  completionChartData,
  ageGroupChartData as baseAgeData,
} from "@/lib/mockData";

// Country-specific data for filtering
const countryStats = {
  all: { youth: 9615, trainers: 127, universities: 17, partners: 38, projects: 487, femalePercent: 48.2 },
  KE: { youth: 3375, trainers: 45, universities: 6, partners: 14, projects: 185, femalePercent: 52.0 },
  SN: { youth: 2240, trainers: 32, universities: 5, partners: 11, projects: 115, femalePercent: 48.0 },
  ET: { youth: 4000, trainers: 50, universities: 6, partners: 13, projects: 187, femalePercent: 45.0 },
};

const genderStats = {
  all: { female: 4630, male: 4985 },
  KE: { female: 1755, male: 1620 },
  SN: { female: 1075, male: 1165 },
  ET: { female: 1800, male: 2200 },
};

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

  // Calculate filtered stats based on country selection
  const filteredStats = useMemo(() => {
    const stats = countryStats[selectedCountry as keyof typeof countryStats] || countryStats.all;
    const gender = genderStats[selectedCountry as keyof typeof genderStats] || genderStats.all;

    // Adjust for gender filter
    let youthCount = stats.youth;
    let femalePercent = stats.femalePercent;

    if (selectedGender === "female") {
      youthCount = gender.female;
      femalePercent = 100;
    } else if (selectedGender === "male") {
      youthCount = gender.male;
      femalePercent = 0;
    }

    // Adjust for status filter (approximate)
    if (selectedStatus === "completed") {
      youthCount = Math.round(youthCount * 0.85);
    } else if (selectedStatus === "in_progress") {
      youthCount = Math.round(youthCount * 0.12);
    } else if (selectedStatus === "dropped") {
      youthCount = Math.round(youthCount * 0.03);
    }

    return {
      totalYouth: youthCount,
      totalTrainers: stats.trainers,
      totalUniversities: stats.universities,
      femalePercentage: femalePercent,
      totalPartners: stats.partners,
      totalProjects: stats.projects,
    };
  }, [selectedCountry, selectedGender, selectedStatus]);

  // Filter country chart data
  const filteredCountryData = useMemo(() => {
    if (selectedCountry === "all") {
      return baseCountryData;
    }
    return baseCountryData.filter(d => d.code === selectedCountry);
  }, [selectedCountry]);

  // Filter gender chart data
  const filteredGenderData = useMemo(() => {
    const gender = genderStats[selectedCountry as keyof typeof genderStats] || genderStats.all;
    const total = gender.female + gender.male;

    if (selectedGender === "female") {
      return [{ name: "Female", value: gender.female, percentage: 100, color: "#EC4899" }];
    } else if (selectedGender === "male") {
      return [{ name: "Male", value: gender.male, percentage: 100, color: "#2563EB" }];
    }

    return [
      { name: "Female", value: gender.female, percentage: (gender.female / total) * 100, color: "#EC4899" },
      { name: "Male", value: gender.male, percentage: (gender.male / total) * 100, color: "#2563EB" },
    ];
  }, [selectedCountry, selectedGender]);

  // Filter age group data
  const filteredAgeData = useMemo(() => {
    if (selectedCountry === "all") {
      return baseAgeData;
    }
    const countryKey = selectedCountry === "KE" ? "kenya" : selectedCountry === "SN" ? "senegal" : "ethiopia";
    return baseAgeData.map(d => ({
      name: d.name,
      kenya: selectedCountry === "KE" ? d.kenya : 0,
      senegal: selectedCountry === "SN" ? d.senegal : 0,
      ethiopia: selectedCountry === "ET" ? d.ethiopia : 0,
    }));
  }, [selectedCountry]);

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
            value={filteredStats.totalYouth}
            icon={Users}
            color="blue"
            trend={{ value: 15, direction: "up" }}
          />
          <StatsCard
            title="Trainers"
            value={filteredStats.totalTrainers}
            icon={GraduationCap}
            color="purple"
          />
          <StatsCard
            title="Partner Universities"
            value={filteredStats.totalUniversities}
            icon={Building2}
            color="orange"
            href="/partners"
          />
          <StatsCard
            title="Female Participation"
            value={filteredStats.femalePercentage}
            isPercentage
            icon={UserCheck}
            color="pink"
          />
          <StatsCard
            title="Total Partners"
            value={filteredStats.totalPartners}
            icon={Handshake}
            color="teal"
            href="/partners"
          />
          <StatsCard
            title="AI Projects Launched"
            value={filteredStats.totalProjects}
            icon={Rocket}
            color="amber"
            trend={{ value: 23, direction: "up" }}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CountryBarChart data={filteredCountryData} />
          <GenderDonutChart data={filteredGenderData} />
          <CompletionLineChart data={completionChartData} />
          <AgeGroupChart data={filteredAgeData} />
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-500">
          <p>
            Communication Essentials • AI for Future Builders • Since May 2025
          </p>
          <p className="mt-1">
            Empowering African youth with AI skills for sustainable development
          </p>
        </footer>
      </main>
    </div>
  );
}
