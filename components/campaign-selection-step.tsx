"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search } from "lucide-react"

interface CampaignSelectionStepProps {
  selectedCampaign: string | null
  onSelectCampaign: (campaignId: string) => void
  onNext: () => void
}

export function CampaignSelectionStep({ selectedCampaign, onSelectCampaign, onNext }: CampaignSelectionStepProps) {
  const campaigns = [
    { id: "1", name: "Q2-2025 Campaign" },
    { id: "2", name: "Q2-2025 Campaign" },
    { id: "3", name: "Q2-2025 Campaign" },
    { id: "4", name: "Q2-2025 Campaign" },
    { id: "5", name: "Q2-2025 Campaign" },
    { id: "6", name: "Q2-2025 Campaign" },
    { id: "7", name: "Q2-2025 Campaign" },
    { id: "8", name: "Q2-2025 Campaign" },
    { id: "9", name: "Q2-2025 Campaign" },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Paso 1</h1>
        <h2 className="text-xl text-gray-700">Selección de la campaña</h2>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input placeholder="Buscar" className="pl-10" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {campaigns.map((campaign) => (
          <Card
            key={campaign.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedCampaign === campaign.id ? "ring-2 ring-green-500 bg-green-50" : "hover:bg-gray-50"
            }`}
            onClick={() => onSelectCampaign(campaign.id)}
          >
            <CardContent className="p-6 text-center">
              <h3 className="font-medium text-gray-900">{campaign.name}</h3>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex justify-between">
        <Button variant="outline" className="text-gray-600 bg-transparent">
          Crear campaña
        </Button>

        <Button onClick={onNext} disabled={!selectedCampaign} className="bg-green-600 hover:bg-green-700">
          Siguiente
        </Button>
      </div>
    </div>
  )
}
