import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export function DashboardMetrics() {
  const metrics = [
    {
      title: "Campañas",
      value: "50",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Facturas",
      value: "150",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Proveedores",
      value: "50",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {metrics.map((metric, index) => (
        <Card key={index} className="relative overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{metric.title}</p>
                <p className={`text-3xl font-bold ${metric.color}`}>{metric.value}</p>
              </div>
              <Button
                size="sm"
                className={`${metric.bgColor} ${metric.color} hover:opacity-80 border-0`}
                variant="outline"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
