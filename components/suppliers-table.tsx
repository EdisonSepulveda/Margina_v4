"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MoreVertical, Mail, Phone, Eye } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface Supplier {
  id: number
  name: string
  rnc: string
  email: string
  phone: string
  category: string
  status: "Activo" | "Inactivo" | "Pendiente"
  totalInvoices: number
  outstandingBalance: string
  averageDiscount: string
  lastActivity: string
}

const mockSuppliers: Supplier[] = [
  {
    id: 1,
    name: "Distribuidora Nacional S.A.",
    rnc: "130-12345-6",
    email: "contacto@distribuidora.com.do",
    phone: "+1 (809) 555-1234",
    category: "Distribución",
    status: "Activo",
    totalInvoices: 45,
    outstandingBalance: "$125,430.50",
    averageDiscount: "3.2%",
    lastActivity: "Hace 2 días",
  },
  {
    id: 2,
    name: "Servicios Industriales del Caribe",
    rnc: "130-54321-9",
    email: "ventas@servicios.com.do",
    phone: "+1 (809) 555-5678",
    category: "Servicios",
    status: "Activo",
    totalInvoices: 32,
    outstandingBalance: "$89,250.00",
    averageDiscount: "2.8%",
    lastActivity: "Hace 1 día",
  },
  {
    id: 3,
    name: "Importadora del Este",
    rnc: "130-98765-4",
    email: "info@importadora.com.do",
    phone: "+1 (809) 555-9012",
    category: "Importación",
    status: "Pendiente",
    totalInvoices: 18,
    outstandingBalance: "$54,800.75",
    averageDiscount: "4.1%",
    lastActivity: "Hace 5 días",
  },
  {
    id: 4,
    name: "Construcciones Modernas SRL",
    rnc: "130-11223-3",
    email: "admin@construcciones.com.do",
    phone: "+1 (809) 555-3456",
    category: "Construcción",
    status: "Activo",
    totalInvoices: 67,
    outstandingBalance: "$234,120.00",
    averageDiscount: "2.5%",
    lastActivity: "Hoy",
  },
  {
    id: 5,
    name: "Tecnología y Equipos SA",
    rnc: "130-44556-7",
    email: "ventas@tecnoequipos.com.do",
    phone: "+1 (809) 555-7890",
    category: "Tecnología",
    status: "Activo",
    totalInvoices: 29,
    outstandingBalance: "$78,950.25",
    averageDiscount: "3.5%",
    lastActivity: "Hace 3 horas",
  },
  {
    id: 6,
    name: "Alimentos Premium del Caribe",
    rnc: "130-77889-9",
    email: "contacto@alimentos.com.do",
    phone: "+1 (809) 555-2468",
    category: "Alimentos",
    status: "Activo",
    totalInvoices: 95,
    outstandingBalance: "$156,780.50",
    averageDiscount: "2.9%",
    lastActivity: "Hace 1 hora",
  },
]

export function SuppliersTable() {
  const [suppliers] = useState<Supplier[]>(mockSuppliers)

  const getStatusColor = (status: Supplier["status"]) => {
    switch (status) {
      case "Activo":
        return "bg-green-100 text-green-800"
      case "Inactivo":
        return "bg-gray-100 text-gray-800"
      case "Pendiente":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Proveedor
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                RNC/Cédula
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Contacto
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Categoría
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Facturas
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Saldo Pendiente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Desc. Prom.
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {suppliers.map((supplier) => (
              <tr key={supplier.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 font-semibold text-sm">
                        {supplier.name.charAt(0)}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {supplier.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {supplier.lastActivity}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{supplier.rnc}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2 text-sm text-gray-900">
                    <Mail className="h-4 w-4 text-gray-400" />
                    {supplier.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                    <Phone className="h-4 w-4 text-gray-400" />
                    {supplier.phone}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge variant="secondary" className="text-xs">
                    {supplier.category}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <Badge className={getStatusColor(supplier.status)}>
                    {supplier.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <div className="font-medium">{supplier.totalInvoices}</div>
                  <div className="text-xs text-gray-500">facturas</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                  {supplier.outstandingBalance}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className="font-medium text-green-600">
                    {supplier.averageDiscount}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        Ver Detalles
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Mail className="mr-2 h-4 w-4" />
                        Enviar Email
                      </DropdownMenuItem>
                      <DropdownMenuItem>Editar</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">
                        Desactivar
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
        <div className="flex-1 flex justify-between sm:hidden">
          <Button variant="outline">Anterior</Button>
          <Button variant="outline">Siguiente</Button>
        </div>
        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gray-700">
              Mostrando <span className="font-medium">1</span> a{" "}
              <span className="font-medium">{suppliers.length}</span> de{" "}
              <span className="font-medium">{suppliers.length}</span> proveedores
            </p>
          </div>
          <div>
            <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
              <Button variant="outline" size="sm" className="rounded-l-md">
                Anterior
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-green-50 border-green-500 text-green-600"
              >
                1
              </Button>
              <Button variant="outline" size="sm">
                2
              </Button>
              <Button variant="outline" size="sm">
                3
              </Button>
              <Button variant="outline" size="sm" className="rounded-r-md">
                Siguiente
              </Button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}
