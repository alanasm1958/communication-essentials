// Country types
export interface Country {
  id: string;
  name: string;
  code: string;
  region: string;
  flag_emoji: string;
  population: number;
  youth_population_percentage: number;
  capital: string;
}

// Partner types
export interface Partner {
  id: string;
  name: string;
  type: "client" | "university" | "government" | "ngo" | "innovation_hub" | "private_sector";
  country_id: string | null;
  logo_url?: string;
  website?: string;
  contact_person?: string;
  email?: string;
  phone?: string;
  address?: string;
  description?: string;
  students_count?: number;
  is_active: boolean;
}

// Trainer types
export interface Trainer {
  id: string;
  first_name: string;
  last_name: string;
  gender: "male" | "female" | "other";
  date_of_birth?: string;
  email?: string;
  phone?: string;
  country_id: string;
  sub_region_id?: string;
  education_level?: string;
  professional_background?: string;
  languages?: string[];
  tot_completion_date?: string;
  certification_number?: string;
  status: "active" | "inactive" | "on_leave";
  profile_image_url?: string;
  bio?: string;
}

// Youth types
export interface Youth {
  id: string;
  first_name: string;
  last_name: string;
  gender: "male" | "female" | "other";
  date_of_birth?: string;
  age?: number;
  age_group?: "15-19" | "20-24" | "25-29" | "30-35";
  email?: string;
  phone?: string;
  country_id: string;
  sub_region_id?: string;
  education_level?: string;
  employment_status_pre?: string;
  employment_status_post?: string;
  primary_trainer_id?: string;
  enrollment_date: string;
  completion_date?: string;
  status: "enrolled" | "in_progress" | "completed" | "dropped";
  certificate_issued: boolean;
  certificate_number?: string;
}

// Course types
export interface Course {
  id: string;
  code: string;
  name: string;
  description?: string;
  duration_hours: number;
  sequence_order: number;
  is_core: boolean;
  learning_outcomes?: string[];
  delivery_mode?: string;
}

// Analytics types
export interface AnalyticsSummary {
  country_id: string;
  country_name: string;
  country_code: string;
  total_trainers: number;
  active_trainers: number;
  total_youth: number;
  completed_youth: number;
  female_youth: number;
  male_youth: number;
  female_percentage: number;
  total_universities: number;
  total_partners: number;
  total_projects: number;
  deployed_projects: number;
  total_startups: number;
}

// Dashboard stats types
export interface DashboardStats {
  totalYouth: number;
  totalTrainers: number;
  totalUniversities: number;
  femalePercentage: number;
  totalPartners: number;
  totalProjects: number;
}

// Filter state types
export interface FilterState {
  country: string | null;
  region: string | null;
  gender: string | null;
  ageGroup: string | null;
  dateRange: {
    start: string | null;
    end: string | null;
  };
  partner: string | null;
  status: string | null;
  course: string | null;
}

// Chart data types
export interface CountryChartData {
  name: string;
  code: string;
  youth: number;
  trainers: number;
  completed: number;
}

export interface GenderChartData {
  name: string;
  value: number;
  percentage: number;
  color: string;
}

export interface AgeGroupChartData {
  name: string;
  kenya: number;
  senegal: number;
  ethiopia: number;
}

export interface CompletionChartData {
  month: string;
  completed: number;
  enrolled: number;
}
