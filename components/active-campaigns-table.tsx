import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ActiveCampaignsTable() {
  const campaigns = [
    {
      name: "Q2-2025 Campaign",
      date: "2025-06-15",
      expectedPerformance: "10%",
      subscriptionPerformance: "2%",
    },
    {
      name: "Year-End 2024",
      date: "2024-12-01",
      expectedPerformance: "10%",
      subscriptionPerformance: "2%",
    },
    {
      name: "Summer Bonds",
      date: "2025-08-01",
      expectedPerformance: "10%",
      subscriptionPerformance: "2%",
    },
    {
      name: "Q2-2025 Campaign",
      date: "2025-06-15",
      expectedPerformance: "10%",
      subscriptionPerformance: "2%",
    },
    {
      name: "Year-End 2024",
      date: "2024-12-01",
      expectedPerformance: "10%",
      subscriptionPerformance: "2%",
    },
    {
      name: "Summer Bonds",
      date: "2025-08-01",
      expectedPerformance: "10%",
      subscriptionPerformance: "2%",
    },
  ]

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <CardTitle className="text-lg font-semibold">Campañas Activas</CardTitle>
        <Select defaultValue="percentage">
          <SelectTrigger className="w-48 h-8 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="percentage">Rendimiento en porcentaje</SelectItem>
            <SelectItem value="amount">Rendimiento en monto</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-4 text-xs font-medium text-gray-500 pb-2 border-b">
            <div>Nombre</div>
            <div>Fecha de desembolso prevista</div>
            <div>Rendimiento esperado</div>
            <div>Rendimiento suscrito</div>
          </div>

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {campaigns.map((campaign, index) => (
              <div key={index} className="grid grid-cols-4 gap-4 text-sm py-2 hover:bg-gray-50 rounded">
                <div className="font-medium text-gray-900">{campaign.name}</div>
                <div className="text-gray-600">{campaign.date}</div>
                <div className="text-gray-600">{campaign.expectedPerformance}</div>
                <div className="text-gray-600">{campaign.subscriptionPerformance}</div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
