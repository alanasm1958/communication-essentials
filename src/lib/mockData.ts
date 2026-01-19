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

// Completion rates over time (monthly data) - Program started May 2025
export const completionChartData: CompletionChartData[] = [
  { month: "May 2025", completed: 0, enrolled: 2400 },
  { month: "Jun 2025", completed: 0, enrolled: 4200 },
  { month: "Jul 2025", completed: 0, enrolled: 5800 },
  { month: "Aug 2025", completed: 1850, enrolled: 7200 },
  { month: "Sep 2025", completed: 3400, enrolled: 8100 },
  { month: "Oct 2025", completed: 5200, enrolled: 8800 },
  { month: "Nov 2025", completed: 6800, enrolled: 9200 },
  { month: "Dec 2025", completed: 8172, enrolled: 9615 },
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

// Impact metrics (8 months since May 2025)
export const impactMetrics = {
  employedFullTime: 407,
  employedPartTime: 296,
  selfEmployed: 241,
  furtherEducation: 185,
  aiProjectsLaunched: 487,
  startupsRegistered: 45,
  farmersReached: 6800,
  studentsUsingAITools: 9500,
};
