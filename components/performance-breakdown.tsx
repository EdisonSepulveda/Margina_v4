import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function PerformanceBreakdown() {
  const categoryData = [
    { name: "Electricidad", percentage: "15%" },
    { name: "Cadena de suministro", percentage: "35%" },
    { name: "Alimentos y bebidas", percentage: "20%" },
  ]

  const supplierData = [
    { name: "Soluciones Aponte", amount: "50,000 USD" },
    { name: "Asociación kenedy", amount: "25,000 USD" },
    { name: "Inversiones Dynamo", amount: "10,000 USD" },
  ]

  const sizeData = [
    { name: "Pequeña", percentage: "15%" },
    { name: "Mediana", percentage: "35%" },
    { name: "Grande", percentage: "20%" },
  ]

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Return by Category */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-base font-semibold">Retorno por categoría</CardTitle>
          <div className="flex items-center space-x-2">
            <Select defaultValue="mtd">
              <SelectTrigger className="w-16 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mtd">MTD</SelectItem>
                <SelectItem value="ytd">YTD</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="percentage">
              <SelectTrigger className="w-32 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Total en porcentaje</SelectItem>
                <SelectItem value="amount">Total en monto</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {categoryData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{item.name}</span>
                <span className="font-medium">{item.percentage}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Return by Supplier */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-base font-semibold">Retorno por proveedor</CardTitle>
          <div className="flex items-center space-x-2">
            <Select defaultValue="ytd">
              <SelectTrigger className="w-16 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ytd">YTD</SelectItem>
                <SelectItem value="mtd">MTD</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="usd">
              <SelectTrigger className="w-40 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="usd">Total en monto suscrito USD</SelectItem>
                <SelectItem value="percentage">Total en porcentaje</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {supplierData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{item.name}</span>
                <span className="font-medium">{item.amount}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Return by Supplier Size */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-base font-semibold">Retorno por tamaño de proveedor</CardTitle>
          <div className="flex items-center space-x-2">
            <Select defaultValue="mtd">
              <SelectTrigger className="w-16 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mtd">MTD</SelectItem>
                <SelectItem value="ytd">YTD</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="percentage">
              <SelectTrigger className="w-32 h-7 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="percentage">Total en porcentaje</SelectItem>
                <SelectItem value="amount">Total en monto</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sizeData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{item.name}</span>
                <span className="font-medium">{item.percentage}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
