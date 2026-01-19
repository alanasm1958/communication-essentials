"use client";

import { useState } from "react";
import { Building2, Plus, Download, Mail, ExternalLink, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockPartnersData, getPartnerTypeLabel, getPartnerTypeColor } from "@/lib/mockPartnersData";
import { getCountryName } from "@/lib/mockYouthData";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function PartnersPage() {
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const filteredData = mockPartnersData.filter((partner) => {
    if (selectedCountry !== "all" && partner.country_id !== selectedCountry && partner.country_id !== null) return false;
    if (selectedType !== "all" && partner.type !== selectedType) return false;
    return true;
  });

  const universities = mockPartnersData.filter((p) => p.type === "university");
  const clients = mockPartnersData.filter((p) => p.type === "client");
  const hubs = mockPartnersData.filter((p) => p.type === "innovation_hub");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-teal-100 rounded-lg">
                <Building2 className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Partners</h1>
                <p className="text-sm text-gray-500">
                  38 Partners across 3 African countries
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
                Add Partner
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">Total Partners</p>
              <p className="text-2xl font-bold text-teal-600">38</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">Primary Clients</p>
              <p className="text-2xl font-bold text-purple-600">{clients.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">Universities</p>
              <p className="text-2xl font-bold text-blue-600">{universities.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-500">Innovation Hubs</p>
              <p className="text-2xl font-bold text-orange-600">{hubs.length}</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 border border-gray-200 mb-6 flex flex-wrap items-center gap-4">
          <span className="text-sm font-medium text-gray-600">Filters:</span>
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
          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="client">Primary Client</SelectItem>
              <SelectItem value="university">University</SelectItem>
              <SelectItem value="government">Government</SelectItem>
              <SelectItem value="innovation_hub">Innovation Hub</SelectItem>
              <SelectItem value="private_sector">Private Sector</SelectItem>
              <SelectItem value="ngo">NGO</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredData.map((partner) => (
            <Card key={partner.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg font-semibold text-gray-900 leading-tight">
                    {partner.name}
                  </CardTitle>
                  <span
                    className={cn(
                      "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap",
                      getPartnerTypeColor(partner.type)
                    )}
                  >
                    {getPartnerTypeLabel(partner.type)}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {partner.description}
                </p>
                <div className="space-y-2 text-sm">
                  {partner.country_id && (
                    <div className="flex items-center gap-2 text-gray-500">
                      <span>
                        {partner.country_id === "KE" ? "🇰🇪" : partner.country_id === "SN" ? "🇸🇳" : "🇪🇹"}
                      </span>
                      <span>{getCountryName(partner.country_id)}</span>
                    </div>
                  )}
                  {partner.students_count && (
                    <div className="flex items-center gap-2 text-gray-500">
                      <Users className="w-4 h-4" />
                      <span>{partner.students_count.toLocaleString()} students</span>
                    </div>
                  )}
                  {partner.email && (
                    <div className="flex items-center gap-2 text-gray-500">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{partner.email}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
