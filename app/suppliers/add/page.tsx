import { SupplierWizard } from "@/components/supplier-wizard"
import { DashboardHeader } from "@/components/dashboard-header"

export default function AddSupplierPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SupplierWizard />
      </main>
    </div>
  )
}
