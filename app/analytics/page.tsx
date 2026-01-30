import { DashboardHeader } from "@/components/dashboard-header"
import { YieldComparisonDashboard } from "@/components/yield-comparison-dashboard"

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-gray-900">
            Análisis de Rendimiento
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Compare el rendimiento de su estrategia de descuento dinámico con
            instrumentos del mercado
          </p>
        </div>

        <YieldComparisonDashboard />
      </main>
    </div>
  )
}
