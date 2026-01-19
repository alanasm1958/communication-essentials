"use client";

import { Filter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface FilterBarProps {
  selectedCountry: string;
  selectedGender: string;
  selectedAgeGroup: string;
  selectedStatus: string;
  onCountryChange: (value: string) => void;
  onGenderChange: (value: string) => void;
  onAgeGroupChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClearFilters: () => void;
}

const countries = [
  { value: "all", label: "All Countries" },
  { value: "KE", label: "🇰🇪 Kenya" },
  { value: "SN", label: "🇸🇳 Senegal" },
  { value: "ET", label: "🇪🇹 Ethiopia" },
];

const genders = [
  { value: "all", label: "All Genders" },
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
];

const ageGroups = [
  { value: "all", label: "All Ages" },
  { value: "15-19", label: "15-19 years" },
  { value: "20-24", label: "20-24 years" },
  { value: "25-29", label: "25-29 years" },
  { value: "30-35", label: "30-35 years" },
];

const statuses = [
  { value: "all", label: "All Statuses" },
  { value: "completed", label: "Completed" },
  { value: "in_progress", label: "In Progress" },
  { value: "enrolled", label: "Enrolled" },
  { value: "dropped", label: "Dropped Out" },
];

export function FilterBar({
  selectedCountry,
  selectedGender,
  selectedAgeGroup,
  selectedStatus,
  onCountryChange,
  onGenderChange,
  onAgeGroupChange,
  onStatusChange,
  onClearFilters,
}: FilterBarProps) {
  const hasActiveFilters =
    selectedCountry !== "all" ||
    selectedGender !== "all" ||
    selectedAgeGroup !== "all" ||
    selectedStatus !== "all";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <div className="flex items-center gap-2 text-gray-600">
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filters</span>
        </div>

        <div className="flex flex-wrap gap-3 flex-1">
          <Select value={selectedCountry} onValueChange={onCountryChange}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map((country) => (
                <SelectItem key={country.value} value={country.value}>
                  {country.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedGender} onValueChange={onGenderChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Gender" />
            </SelectTrigger>
            <SelectContent>
              {genders.map((gender) => (
                <SelectItem key={gender.value} value={gender.value}>
                  {gender.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedAgeGroup} onValueChange={onAgeGroupChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Age Group" />
            </SelectTrigger>
            <SelectContent>
              {ageGroups.map((age) => (
                <SelectItem key={age.value} value={age.value}>
                  {age.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedStatus} onValueChange={onStatusChange}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>
    </div>
  );
}
