import { DashboardHeader } from "@/components/dashboard-header"
import { CampaignBiddingInterface } from "@/components/campaign-bidding-interface"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function CampaignDetailPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/campaigns">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Campañas
            </Button>
          </Link>
        </div>

        <CampaignBiddingInterface />
      </main>
    </div>
  )
}
