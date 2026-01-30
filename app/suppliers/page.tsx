import { DashboardHeader } from "@/components/dashboard-header"
import { SuppliersTable } from "@/components/suppliers-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Search, Filter, Download } from "lucide-react"
import Link from "next/link"

export default function SuppliersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Proveedores</h1>
            <p className="text-sm text-gray-600 mt-1">
              Gestione su base de proveedores y su información de contacto
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="Buscar proveedores" className="pl-10 w-64" />
            </div>

            <Button variant="outline" className="flex items-center space-x-2">
              <Filter className="w-4 h-4" />
              <span>Filtrar</span>
            </Button>

            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Exportar</span>
            </Button>

            <Link href="/suppliers/add">
              <Button className="bg-green-600 hover:bg-green-700 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Añadir Proveedor</span>
              </Button>
            </Link>
          </div>
        </div>

        <SuppliersTable />
      </main>
    </div>
  )
}
