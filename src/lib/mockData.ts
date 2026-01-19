import type {
  CountryChartData,
  GenderChartData,
  AgeGroupChartData,
  CompletionChartData,
  DashboardStats,
} from "./types";

// Dashboard statistics based on the plan
export const dashboardStats: DashboardStats = {
  totalYouth: 9615,
  totalTrainers: 127,
  totalUniversities: 17,
  femalePercentage: 48.2,
  totalPartners: 38,
  totalProjects: 487,
};

// Country chart data
export const countryChartData: CountryChartData[] = [
  { name: "Kenya", code: "KE", youth: 3375, trainers: 45, completed: 2868 },
  { name: "Senegal", code: "SN", youth: 2240, trainers: 32, completed: 1904 },
  { name: "Ethiopia", code: "ET", youth: 4000, trainers: 50, completed: 3400 },
];

// Gender distribution data
export const genderChartData: GenderChartData[] = [
  {
    name: "Female",
    value: 4630,
    percentage: 48.2,
    color: "#EC4899",
  },
  {
    name: "Male",
    value: 4985,
    percentage: 51.8,
    color: "#2563EB",
  },
];

// Age group distribution by country
export const ageGroupChartData: AgeGroupChartData[] = [
  { name: "15-19", kenya: 945, senegal: 627, ethiopia: 1120 },
  { name: "20-24", kenya: 1418, senegal: 941, ethiopia: 1680 },
  { name: "25-29", kenya: 742, senegal: 493, ethiopia: 880 },
  { name: "30-35", kenya: 270, senegal: 179, ethiopia: 320 },
];

// Completion rates over time (monthly data)
export const completionChartData: CompletionChartData[] = [
  { month: "Mar 2024", completed: 450, enrolled: 1200 },
  { month: "Apr 2024", completed: 1250, enrolled: 2800 },
  { month: "May 2024", completed: 2400, enrolled: 4500 },
  { month: "Jun 2024", completed: 3800, enrolled: 6200 },
  { month: "Jul 2024", completed: 5200, enrolled: 7800 },
  { month: "Aug 2024", completed: 6500, enrolled: 8600 },
  { month: "Sep 2024", completed: 7400, enrolled: 9200 },
  { month: "Oct 2024", completed: 8172, enrolled: 9615 },
];

// Country-specific statistics
export const countryStats = {
  KE: {
    totalYouth: 3375,
    completedYouth: 2868,
    femaleYouth: 1755,
    maleYouth: 1620,
    trainers: 45,
    completionRate: 85,
  },
  SN: {
    totalYouth: 2240,
    completedYouth: 1904,
    femaleYouth: 1075,
    maleYouth: 1165,
    trainers: 32,
    completionRate: 85,
  },
  ET: {
    totalYouth: 4000,
    completedYouth: 3400,
    femaleYouth: 1800,
    maleYouth: 2200,
    trainers: 50,
    completionRate: 85,
  },
};

// Impact metrics
export const impactMetrics = {
  employedFullTime: 1923,
  employedPartTime: 1442,
  selfEmployed: 1154,
  furtherEducation: 962,
  aiProjectsLaunched: 487,
  startupsFound: 67,
  farmersReached: 8500,
  studentsUsingAITools: 12000,
};
