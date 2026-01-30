"use client"

import { CampaignCard } from "@/components/campaign-card"

export function CampaignsGrid() {
  const campaigns = [
    {
      id: "1",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Logística",
      status: "Activo",
    },
    {
      id: "2",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Construcción",
      status: "Activo",
    },
    {
      id: "3",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Logística",
      status: "Activo",
    },
    {
      id: "4",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Logística",
      status: "Activo",
    },
    {
      id: "5",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Construcción",
      status: "Activo",
    },
    {
      id: "6",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Construcción",
      status: "Activo",
    },
    {
      id: "7",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Logística",
      status: "Activo",
    },
    {
      id: "8",
      name: "Q2-2025 Campaign",
      disbursementDate: "2025-06-15",
      expectedReturn: "500,000.00",
      subscriptionPercentage: "50%",
      category: "Logística",
      status: "Activo",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {campaigns.map((campaign) => (
        <CampaignCard key={campaign.id} campaign={campaign} />
      ))}
    </div>
  )
}
