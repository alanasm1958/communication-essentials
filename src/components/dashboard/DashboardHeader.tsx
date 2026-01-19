"use client";

import { Sparkles } from "lucide-react";

export function DashboardHeader() {
  return (
    <header className="bg-white border-b-4 border-oxfam-green">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-oxfam-green to-deep-green">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-dark tracking-tight">
                COMMUNICATION ESSENTIALS
              </h1>
              <p className="text-base sm:text-lg font-medium text-oxfam-green">
                AI for Future Builders
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <div className="flex -space-x-2">
              <span className="text-2xl">🇰🇪</span>
              <span className="text-2xl">🇸🇳</span>
              <span className="text-2xl">🇪🇹</span>
            </div>
            <span className="text-sm text-gray-500 font-medium">3 Countries</span>
          </div>
        </div>
      </div>
    </header>
  );
}
