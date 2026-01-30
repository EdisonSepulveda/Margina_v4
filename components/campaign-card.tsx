"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Edit, Trash2, Eye } from "lucide-react"

interface Campaign {
  id: string
  name: string
  disbursementDate: string
  expectedReturn: string
  subscriptionPercentage: string
  category: string
  status: string
}

interface CampaignCardProps {
  campaign: Campaign
}

export function CampaignCard({ campaign }: CampaignCardProps) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Logística":
        return "bg-blue-100 text-blue-800"
      case "Construcción":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Activo":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}>
              {campaign.status}
            </span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Eye className="w-4 h-4 mr-2" />
                Ver detalles
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Edit className="w-4 h-4 mr-2" />
                Editar
              </DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-gray-900 text-lg">{campaign.name}</h3>

          <div className="space-y-2 text-sm">
            <div>
              <span className="text-gray-600">Fecha de desembolso prevista:</span>
              <div className="font-medium text-gray-900">{campaign.disbursementDate}</div>
            </div>

            <div>
              <span className="text-gray-600">Rendimiento esperado:</span>
              <div className="font-medium text-gray-900">{campaign.expectedReturn}</div>
            </div>

            <div>
              <span className="text-gray-600">Porcentaje suscrito:</span>
              <div className="font-medium text-gray-900">{campaign.subscriptionPercentage}</div>
            </div>
          </div>

          <div className="pt-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(campaign.category)}`}>
              {campaign.category}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
