import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardMetrics } from "@/components/dashboard-metrics"
import { DashboardCharts } from "@/components/dashboard-charts"
import { ActiveCampaignsTable } from "@/components/active-campaigns-table"
import { PerformanceBreakdown } from "@/components/performance-breakdown"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">Tablero</h1>
        </div>

        {/* Metrics Cards */}
        <DashboardMetrics />

        {/* Charts and Active Campaigns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <DashboardCharts />
          <ActiveCampaignsTable />
        </div>

        {/* Performance Breakdown */}
        <PerformanceBreakdown />
      </main>
    </div>
  )
}
