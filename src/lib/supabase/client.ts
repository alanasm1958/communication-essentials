import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      countries: {
        Row: {
          id: string;
          name: string;
          code: string;
          region: string;
          flag_emoji: string | null;
          population: number | null;
          youth_population_percentage: number | null;
          capital: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["countries"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["countries"]["Insert"]>;
      };
      trainers: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          gender: "male" | "female" | "other";
          date_of_birth: string | null;
          email: string | null;
          phone: string | null;
          country_id: string;
          sub_region_id: string | null;
          education_level: string | null;
          professional_background: string | null;
          languages: string[] | null;
          tot_completion_date: string | null;
          certification_number: string | null;
          status: "active" | "inactive" | "on_leave";
          profile_image_url: string | null;
          bio: string | null;
          linkedin_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["trainers"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["trainers"]["Insert"]>;
      };
      youth: {
        Row: {
          id: string;
          first_name: string;
          last_name: string;
          gender: "male" | "female" | "other";
          date_of_birth: string | null;
          age: number | null;
          age_group: "15-19" | "20-24" | "25-29" | "30-35" | null;
          email: string | null;
          phone: string | null;
          country_id: string;
          sub_region_id: string | null;
          education_level: string | null;
          employment_status_pre: string | null;
          employment_status_post: string | null;
          primary_trainer_id: string | null;
          enrollment_date: string;
          completion_date: string | null;
          status: "enrolled" | "in_progress" | "completed" | "dropped";
          dropout_reason: string | null;
          certificate_issued: boolean;
          certificate_number: string | null;
          profile_image_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["youth"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["youth"]["Insert"]>;
      };
      partners: {
        Row: {
          id: string;
          name: string;
          type: "client" | "university" | "government" | "ngo" | "innovation_hub" | "private_sector";
          country_id: string | null;
          logo_url: string | null;
          website: string | null;
          contact_person: string | null;
          email: string | null;
          phone: string | null;
          address: string | null;
          description: string | null;
          students_count: number | null;
          established_year: number | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["partners"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["partners"]["Insert"]>;
      };
    };
  };
};
