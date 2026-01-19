"use client";

import { useState } from "react";
import { Users, Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/DataTable";
import { FilterBar } from "@/components/dashboard/FilterBar";
import { mockYouthData, getCountryName, getStatusColor } from "@/lib/mockYouthData";
import type { Youth } from "@/lib/types";
import { cn } from "@/lib/utils";

const columns = [
  {
    key: "id",
    header: "ID",
    className: "w-32",
  },
  {
    key: "first_name",
    header: "Name",
    render: (value: unknown, item: Youth) => (
      <div>
        <p className="font-medium text-gray-900">
          {item.first_name} {item.last_name}
        </p>
        <p className="text-xs text-gray-500">{item.email}</p>
      </div>
    ),
  },
  {
    key: "gender",
    header: "Gender",
    render: (value: unknown) => (
      <span className="capitalize">{String(value)}</span>
    ),
  },
  {
    key: "age_group",
    header: "Age Group",
  },
  {
    key: "country_id",
    header: "Country",
    render: (value: unknown) => getCountryName(String(value)),
  },
  {
    key: "education_level",
    header: "Education",
    className: "hidden lg:table-cell",
  },
  {
    key: "status",
    header: "Status",
    render: (value: unknown) => (
      <span
        className={cn(
          "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize",
          getStatusColor(String(value))
        )}
      >
        {String(value).replace("_", " ")}
      </span>
    ),
  },
];

export default function YouthPage() {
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

  // Filter data
  const filteredData = mockYouthData.filter((youth) => {
    if (selectedCountry !== "all" && youth.country_id !== selectedCountry) return false;
    if (selectedGender !== "all" && youth.gender !== selectedGender) return false;
    if (selectedAgeGroup !== "all" && youth.age_group !== selectedAgeGroup) return false;
    if (selectedStatus !== "all" && youth.status !== selectedStatus) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Youth Management</h1>
                <p className="text-sm text-gray-500">
                  Manage and track {filteredData.length.toLocaleString()} youth beneficiaries
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Youth
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-6">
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

        {/* Stats Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold text-gray-900">{filteredData.length.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Completed</p>
            <p className="text-2xl font-bold text-green-600">
              {filteredData.filter((y) => y.status === "completed").length.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">In Progress</p>
            <p className="text-2xl font-bold text-blue-600">
              {filteredData.filter((y) => y.status === "in_progress").length.toLocaleString()}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Female %</p>
            <p className="text-2xl font-bold text-pink-600">
              {((filteredData.filter((y) => y.gender === "female").length / filteredData.length) * 100).toFixed(1)}%
            </p>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          data={filteredData}
          columns={columns}
          searchPlaceholder="Search by name or ID..."
          pageSize={15}
        />
      </main>
    </div>
  );
}
