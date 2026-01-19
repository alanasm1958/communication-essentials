"use client";

import { useState } from "react";
import { GraduationCap, Plus, Download, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/DataTable";
import { mockTrainersData, trainerStats } from "@/lib/mockTrainersData";
import { getCountryName } from "@/lib/mockYouthData";
import type { Trainer } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const columns = [
  {
    key: "certification_number",
    header: "Cert. No",
    className: "w-40",
  },
  {
    key: "first_name",
    header: "Name",
    render: (value: unknown, item: Trainer) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-oxfam-green to-deep-green flex items-center justify-center text-white font-semibold">
          {item.first_name.charAt(0)}{item.last_name.charAt(0)}
        </div>
        <div>
          <p className="font-medium text-gray-900">
            {item.first_name} {item.last_name}
          </p>
          <p className="text-xs text-gray-500">{item.professional_background}</p>
        </div>
      </div>
    ),
  },
  {
    key: "country_id",
    header: "Country",
    render: (value: unknown) => (
      <span className="inline-flex items-center gap-1.5">
        {String(value) === "KE" ? "🇰🇪" : String(value) === "SN" ? "🇸🇳" : "🇪🇹"}
        <span>{getCountryName(String(value))}</span>
      </span>
    ),
  },
  {
    key: "education_level",
    header: "Education",
  },
  {
    key: "email",
    header: "Contact",
    render: (value: unknown, item: Trainer) => (
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <Mail className="w-3 h-3" />
          {item.email}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <Phone className="w-3 h-3" />
          {item.phone}
        </div>
      </div>
    ),
    className: "hidden lg:table-cell",
  },
  {
    key: "tot_completion_date",
    header: "TOT Date",
    render: (value: unknown) => {
      const date = new Date(String(value));
      return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    },
  },
  {
    key: "status",
    header: "Status",
    render: (value: unknown) => (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 capitalize">
        {String(value)}
      </span>
    ),
  },
];

export default function TrainersPage() {
  const [selectedCountry, setSelectedCountry] = useState("all");

  const filteredData = selectedCountry === "all"
    ? mockTrainersData
    : mockTrainersData.filter((t) => t.country_id === selectedCountry);

  const totalTrainers = 127; // From plan
  const activeTrainers = 127;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <GraduationCap className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Trainers</h1>
                <p className="text-sm text-gray-500">
                  {totalTrainers} Master Trainers across 3 countries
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
                Add Trainer
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Country Filter */}
        <div className="mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600">Filter by Country:</span>
            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Countries" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                <SelectItem value="KE">🇰🇪 Kenya</SelectItem>
                <SelectItem value="SN">🇸🇳 Senegal</SelectItem>
                <SelectItem value="ET">🇪🇹 Ethiopia</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Total Trainers</p>
            <p className="text-2xl font-bold text-purple-600">{totalTrainers}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Active</p>
            <p className="text-2xl font-bold text-green-600">{activeTrainers}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Kenya</p>
            <p className="text-2xl font-bold text-gray-900">45</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Senegal / Ethiopia</p>
            <p className="text-2xl font-bold text-gray-900">32 / 50</p>
          </div>
        </div>

        {/* Data Table */}
        <DataTable
          data={filteredData}
          columns={columns}
          searchPlaceholder="Search by name or certification..."
          pageSize={10}
        />
      </main>
    </div>
  );
}
