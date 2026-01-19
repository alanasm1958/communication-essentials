"use client";

import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Target,
  Briefcase,
  Award,
  AlertTriangle,
  CheckCircle,
  Lightbulb,
  Globe,
  GraduationCap,
  Leaf,
  Heart,
  Wallet,
  BookOpen,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CountryBarChart } from "@/components/analytics/CountryBarChart";
import { GenderDonutChart } from "@/components/analytics/GenderDonutChart";
import { CompletionLineChart } from "@/components/analytics/CompletionLineChart";
import { AgeGroupChart } from "@/components/analytics/AgeGroupChart";
import {
  countryChartData,
  genderChartData,
  completionChartData,
  ageGroupChartData,
  impactMetrics,
} from "@/lib/mockData";

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <BarChart3 className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Analytics & Insights</h1>
              <p className="text-sm text-gray-500">
                Comprehensive program analysis and strategic recommendations
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Executive Summary */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-oxfam-green" />
            Executive Summary
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Program Success</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      85% completion rate across all countries, exceeding the 80% target.
                      Training has reached 9,615 youth with only 3% dropout rate.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-blue-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Early Employment Signal</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      51% of first cohort graduates secured employment or started businesses
                      within 4 months. Self-employment rate of 13% shows entrepreneurial mindset.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-amber-500">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Area of Attention</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Ethiopia has lowest female participation (45%). Gender balance
                      initiatives needed. Rural reach remains limited in all countries.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Key Performance Indicators */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-oxfam-green" />
            Key Performance Indicators
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-blue-600">85%</p>
                <p className="text-xs text-gray-500 mt-1">Completion Rate</p>
                <p className="text-xs text-green-600 mt-1">↑ 5% above target</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-green-600">51%</p>
                <p className="text-xs text-gray-500 mt-1">Employment Rate</p>
                <p className="text-xs text-green-600 mt-1">First cohort, 4 mo.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-purple-600">75.7</p>
                <p className="text-xs text-gray-500 mt-1">Avg Youth/Trainer</p>
                <p className="text-xs text-gray-400 mt-1">Target: 75</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-pink-600">48.2%</p>
                <p className="text-xs text-gray-500 mt-1">Female Participation</p>
                <p className="text-xs text-amber-600 mt-1">Target: 50%</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-teal-600">3%</p>
                <p className="text-xs text-gray-500 mt-1">Dropout Rate</p>
                <p className="text-xs text-green-600 mt-1">Below 5% target</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-3xl font-bold text-amber-600">487</p>
                <p className="text-xs text-gray-500 mt-1">AI Projects</p>
                <p className="text-xs text-green-600 mt-1">50% deployed</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Country Analysis */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-oxfam-green" />
            Country Performance Analysis
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {/* Kenya */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  🇰🇪 Kenya
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Top Performer</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Youth Trained</span>
                    <span className="font-semibold">3,375</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Female %</span>
                    <span className="font-semibold text-green-600">52%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Completion Rate</span>
                    <span className="font-semibold">85%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Projects Launched</span>
                    <span className="font-semibold">185</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Startups Registered</span>
                    <span className="font-semibold">18</span>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-500">
                      <strong>Insight:</strong> Highest female participation and startup creation.
                      Strong tech ecosystem in Nairobi driving outcomes.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Senegal */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  🇸🇳 Senegal
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">Steady Growth</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Youth Trained</span>
                    <span className="font-semibold">2,240</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Female %</span>
                    <span className="font-semibold">48%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Completion Rate</span>
                    <span className="font-semibold">85%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Projects Launched</span>
                    <span className="font-semibold">115</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Startups Registered</span>
                    <span className="font-semibold">12</span>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-500">
                      <strong>Insight:</strong> Bilingual advantage (French/English) opens
                      West African markets. Strong government partnership with ADIE.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ethiopia */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  🇪🇹 Ethiopia
                  <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">High Volume</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Youth Trained</span>
                    <span className="font-semibold">4,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Female %</span>
                    <span className="font-semibold text-amber-600">45%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Completion Rate</span>
                    <span className="font-semibold">85%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Projects Launched</span>
                    <span className="font-semibold">187</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Startups Registered</span>
                    <span className="font-semibold">15</span>
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-500">
                      <strong>Insight:</strong> Highest volume but needs gender balance improvement.
                      AU headquarters proximity offers policy influence opportunities.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Employment Outcomes */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-oxfam-green" />
            Employment Outcomes (First Cohort - 4 Months Post-Training)
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Employment Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-gray-500 mb-4">Based on 1,850 first cohort graduates (Aug 2025)</p>
                <div className="space-y-4">
                  {[
                    { label: "Full-time Employment", value: 407, percent: 22, color: "bg-blue-500" },
                    { label: "Part-time Employment", value: 296, percent: 16, color: "bg-green-500" },
                    { label: "Self-employed/Freelance", value: 241, percent: 13, color: "bg-purple-500" },
                    { label: "Further Education", value: 185, percent: 10, color: "bg-amber-500" },
                    { label: "Still Seeking", value: 573, percent: 31, color: "bg-gray-400" },
                    { label: "Pending Survey", value: 148, percent: 8, color: "bg-gray-200" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">{item.label}</span>
                        <span className="font-medium">{item.value.toLocaleString()} ({item.percent}%)</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Employment Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-green-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <TrendingUp className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-900">Strong Tech Sector Absorption</p>
                      <p className="text-sm text-green-700">
                        35% of employed graduates work in tech companies. Local startups
                        and iHub/iceaddis network crucial for job placement.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-blue-900">Entrepreneurship Trend</p>
                      <p className="text-sm text-blue-700">
                        13% self-employment rate is 3x the regional average. Module 7
                        (AI Entrepreneurship) showing direct impact on startup creation.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-amber-50 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-amber-900">Gap to Address</p>
                      <p className="text-sm text-amber-700">
                        34% still seeking employment suggests need for stronger
                        industry partnerships and job placement support programs.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* AI Projects Impact */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-oxfam-green" />
            AI Projects by Sector & Impact
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
            {[
              {
                sector: "Agriculture",
                icon: Leaf,
                count: 135,
                percent: 28,
                color: "green",
                impact: "8,500+ farmers reached",
                insight: "Crop disease detection and yield prediction most popular. Strong alignment with SDG 2."
              },
              {
                sector: "Healthcare",
                icon: Heart,
                count: 97,
                percent: 20,
                color: "red",
                impact: "2,950+ patients served",
                insight: "Diagnostic tools for malaria and TB showing 85% accuracy. Addressing doctor shortage."
              },
              {
                sector: "Education",
                icon: BookOpen,
                count: 92,
                percent: 19,
                color: "blue",
                impact: "12,000+ students using tools",
                insight: "Adaptive learning platforms in local languages. Bridging urban-rural education gap."
              },
              {
                sector: "Financial Services",
                icon: Wallet,
                count: 73,
                percent: 15,
                color: "amber",
                impact: "3,200+ micro-entrepreneurs",
                insight: "Credit scoring for unbanked populations. Mobile money integration driving adoption."
              },
              {
                sector: "Environment",
                icon: Globe,
                count: 48,
                percent: 10,
                color: "teal",
                impact: "Climate monitoring active",
                insight: "Satellite imagery analysis for deforestation. Carbon tracking tools emerging."
              },
              {
                sector: "Other",
                icon: Target,
                count: 42,
                percent: 8,
                color: "purple",
                impact: "Various applications",
                insight: "Includes governance, transportation, and creative industries applications."
              },
            ].map((item) => (
              <Card key={item.sector}>
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2 rounded-lg bg-${item.color}-100`}>
                      <item.icon className={`w-5 h-5 text-${item.color}-600`} />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{item.sector}</p>
                      <p className="text-sm text-gray-500">{item.count} projects ({item.percent}%)</p>
                    </div>
                  </div>
                  <div className={`text-sm font-medium text-${item.color}-600 mb-2`}>
                    {item.impact}
                  </div>
                  <p className="text-xs text-gray-500">{item.insight}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Social Impact */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-oxfam-green" />
            Indirect Beneficiaries & Ripple Effect
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <Card className="bg-gradient-to-br from-green-500 to-green-700 text-white">
              <CardContent className="p-4">
                <Leaf className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-3xl font-bold">6,800+</p>
                <p className="text-sm text-white/80">Farmers using AgriTech solutions</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-500 to-blue-700 text-white">
              <CardContent className="p-4">
                <BookOpen className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-3xl font-bold">9,500+</p>
                <p className="text-sm text-white/80">Students with AI learning tools</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-red-500 to-red-700 text-white">
              <CardContent className="p-4">
                <Heart className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-3xl font-bold">2,400+</p>
                <p className="text-sm text-white/80">Patients via health diagnostics</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-amber-500 to-amber-700 text-white">
              <CardContent className="p-4">
                <Wallet className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-3xl font-bold">2,600+</p>
                <p className="text-sm text-white/80">Micro-entrepreneurs empowered</p>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">
                <strong>Multiplier Effect:</strong> For every youth trained, an average of 2.4 indirect
                beneficiaries are reached through deployed projects. Estimated impact after 8 months:
                <strong> 19,600+ lives improved</strong> across the three countries. This demonstrates
                the scalability of AI skills training as a development intervention.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Charts Section */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-oxfam-green" />
            Detailed Charts
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CountryBarChart data={countryChartData} />
            <GenderDonutChart data={genderChartData} />
            <CompletionLineChart data={completionChartData} />
            <AgeGroupChart data={ageGroupChartData} />
          </div>
        </section>

        {/* Curriculum Modules */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-oxfam-green" />
            Curriculum: 8 Core Modules
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: 1, title: "AI Fundamentals", desc: "Introduction to artificial intelligence concepts and history", hours: 12, completion: 92 },
              { num: 2, title: "AI Ethics & Responsibility", desc: "Ethical considerations, bias detection, and responsible AI use", hours: 8, completion: 89 },
              { num: 3, title: "Data Literacy", desc: "Data collection, cleaning, analysis, and visualization", hours: 16, completion: 87 },
              { num: 4, title: "Machine Learning Intro", desc: "Supervised and unsupervised learning fundamentals", hours: 20, completion: 84 },
              { num: 5, title: "AI for Social Impact", desc: "Applying AI to address community challenges", hours: 12, completion: 86 },
              { num: 6, title: "AI Tools & Platforms", desc: "Hands-on with popular AI/ML tools and cloud platforms", hours: 16, completion: 85 },
              { num: 7, title: "AI Entrepreneurship", desc: "Building AI-powered startups and business models", hours: 12, completion: 88 },
              { num: 8, title: "Capstone Project", desc: "Real-world AI project development and presentation", hours: 24, completion: 82 },
            ].map((module) => (
              <Card key={module.num} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-7 h-7 rounded-full bg-oxfam-green text-white text-sm font-bold flex items-center justify-center">
                      {module.num}
                    </span>
                    <h3 className="font-semibold text-gray-900 text-sm">{module.title}</h3>
                  </div>
                  <p className="text-xs text-gray-500 mb-3 line-clamp-2">{module.desc}</p>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{module.hours} hours</span>
                    <span className="text-green-600 font-medium">{module.completion}% completion</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${module.completion}%` }} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <Card className="mt-4">
            <CardContent className="p-4">
              <p className="text-sm text-gray-600">
                <strong>Total Program:</strong> 120 hours across 8 modules delivered over 16 weeks.
                Average module completion rate of <strong>86.6%</strong>. Capstone projects address real community
                challenges and are evaluated by industry mentors. Graduates receive certification recognized
                by partner universities and employers.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Strategic Recommendations */}
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-oxfam-green" />
            Strategic Recommendations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="border-l-4 border-l-green-500">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">1. Scale Ethiopia Female Enrollment</h3>
                <p className="text-sm text-gray-600">
                  Partner with Ethiopian women&apos;s organizations and offer childcare support
                  during training sessions to increase female participation from 45% to 50%+.
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-blue-500">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">2. Strengthen Job Placement</h3>
                <p className="text-sm text-gray-600">
                  Develop formal partnerships with 50+ tech companies for internship-to-hire
                  pipelines. Target reducing &quot;still seeking&quot; rate from 34% to below 20%.
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-purple-500">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">3. Expand Rural Reach</h3>
                <p className="text-sm text-gray-600">
                  Deploy mobile training units and hybrid learning models to reach youth
                  outside capital cities. Target 30% rural participants by Year 2.
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-l-amber-500">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">4. Project Incubation Support</h3>
                <p className="text-sm text-gray-600">
                  45% of projects are paused or abandoned. Create post-training incubation
                  program with mentorship and seed funding to increase deployment rate.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Footer Note */}
        <div className="text-center text-sm text-gray-500 pt-8 border-t">
          <p>Program started May 2025 • Data as of January 2026</p>
          <p className="mt-1">Communication Essentials • AI for Future Builders</p>
        </div>
      </main>
    </div>
  );
}
