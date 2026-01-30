"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Clock,
  DollarSign,
  TrendingUp,
  Users,
  Calendar,
  AlertCircle,
  CheckCircle2,
  FileText,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface Invoice {
  id: string
  invoiceNumber: string
  amount: number
  dueDate: string
  supplier: string
  description: string
  currentBid?: number
  yourBid?: number
}

export function CampaignBiddingInterface() {
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([])
  const [bids, setBids] = useState<Record<string, number>>({})

  // Mock campaign data
  const campaign = {
    id: "CAMP-2025-001",
    name: "Descuento Dinámico - Febrero 2025",
    status: "active",
    totalAmount: 450000,
    availableFunds: 450000,
    participatingSuppliers: 12,
    totalInvoices: 45,
    deadline: "2025-02-15T23:59:59",
    minDiscountRate: 2.5,
    maxDiscountRate: 8.0,
    paymentDate: "2025-02-20",
    createdAt: "2025-02-01",
  }

  // Mock invoices
  const invoices: Invoice[] = [
    {
      id: "INV-001",
      invoiceNumber: "FAC-2025-001",
      amount: 25000,
      dueDate: "2025-03-15",
      supplier: "Distribuidora Nacional",
      description: "Suministros de oficina Q1",
      currentBid: 3.5,
    },
    {
      id: "INV-002",
      invoiceNumber: "FAC-2025-002",
      amount: 45000,
      dueDate: "2025-03-20",
      supplier: "Servicios Industriales",
      description: "Mantenimiento equipos",
      currentBid: 2.8,
    },
    {
      id: "INV-003",
      invoiceNumber: "FAC-2025-003",
      amount: 18500,
      dueDate: "2025-03-10",
      supplier: "Importadora del Este",
      description: "Materiales construcción",
      currentBid: 4.2,
    },
  ]

  const calculateDiscount = (amount: number, rate: number) => {
    return amount * (rate / 100)
  }

  const calculateAPR = (
    discountRate: number,
    daysToMaturity: number
  ): number => {
    // APR = (Discount / Net Payment) × (365 / Days to Maturity) × 100
    const netPayment = 100 - discountRate
    return (discountRate / netPayment) * (365 / daysToMaturity) * 100
  }

  const getDaysToMaturity = (dueDate: string): number => {
    const due = new Date(dueDate)
    const payment = new Date(campaign.paymentDate)
    const diffTime = Math.abs(due.getTime() - payment.getTime())
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  }

  const handleBidChange = (invoiceId: string, value: string) => {
    const numValue = parseFloat(value)
    if (!isNaN(numValue)) {
      setBids({ ...bids, [invoiceId]: numValue })
    }
  }

  const handleSubmitBids = () => {
    console.log("Submitting bids:", bids)
    // Here you would submit to your API
  }

  const timeRemaining = () => {
    const now = new Date()
    const deadline = new Date(campaign.deadline)
    const diff = deadline.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="space-y-6">
      {/* Campaign Header */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-semibold text-gray-900">
                {campaign.name}
              </h1>
              <Badge className="bg-green-100 text-green-800">
                {campaign.status === "active" ? "Activa" : "Finalizada"}
              </Badge>
            </div>
            <p className="text-sm text-gray-600">
              ID de Campaña: {campaign.id}
            </p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-2 text-orange-600 font-medium">
              <Clock className="h-5 w-5" />
              <span>Tiempo restante: {timeRemaining()}</span>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Cierre: {new Date(campaign.deadline).toLocaleDateString("es-DO")}
            </p>
          </div>
        </div>
      </div>

      {/* Campaign Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Fondos Disponibles</p>
              <p className="text-xl font-semibold text-gray-900">
                ${campaign.availableFunds.toLocaleString()}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Proveedores</p>
              <p className="text-xl font-semibold text-gray-900">
                {campaign.participatingSuppliers}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Facturas</p>
              <p className="text-xl font-semibold text-gray-900">
                {campaign.totalInvoices}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Fecha de Pago</p>
              <p className="text-xl font-semibold text-gray-900">
                {new Date(campaign.paymentDate).toLocaleDateString("es-DO", {
                  day: "2-digit",
                  month: "short",
                })}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Campaign Rules */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Reglas de la Campaña
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900">
                Tasa de Descuento Mínima
              </p>
              <p className="text-2xl font-bold text-green-600">
                {campaign.minDiscountRate}%
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Descuento mínimo aceptable
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <TrendingUp className="h-5 w-5 text-purple-600 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900">
                Tasa de Descuento Máxima
              </p>
              <p className="text-2xl font-bold text-purple-600">
                {campaign.maxDiscountRate}%
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Descuento máximo permitido
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900">Selección Automática</p>
              <p className="text-sm text-gray-600 mt-1">
                Las mejores ofertas serán seleccionadas automáticamente al cierre
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Bidding Interface */}
      <Tabs defaultValue="available" className="space-y-4">
        <TabsList>
          <TabsTrigger value="available">
            Facturas Disponibles ({invoices.length})
          </TabsTrigger>
          <TabsTrigger value="mybids">Mis Ofertas (0)</TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-4">
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Facturas Elegibles para Descuento
                </h3>
                <Button variant="outline" size="sm">
                  Seleccionar Todas
                </Button>
              </div>

              <div className="space-y-4">
                {invoices.map((invoice) => {
                  const daysToMaturity = getDaysToMaturity(invoice.dueDate)
                  const bidRate = bids[invoice.id] || 0
                  const estimatedAPR =
                    bidRate > 0 ? calculateAPR(bidRate, daysToMaturity) : 0

                  return (
                    <div
                      key={invoice.id}
                      className="border rounded-lg p-4 hover:border-green-500 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold text-gray-900">
                              {invoice.invoiceNumber}
                            </h4>
                            <Badge variant="outline">
                              {invoice.supplier}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">
                            {invoice.description}
                          </p>
                          <div className="flex items-center gap-6 text-sm">
                            <div>
                              <span className="text-gray-600">Monto: </span>
                              <span className="font-semibold text-gray-900">
                                ${invoice.amount.toLocaleString()}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-600">
                                Vencimiento:{" "}
                              </span>
                              <span className="font-medium text-gray-900">
                                {new Date(invoice.dueDate).toLocaleDateString(
                                  "es-DO"
                                )}
                              </span>
                            </div>
                            <div>
                              <span className="text-gray-600">
                                Días hasta vencimiento:{" "}
                              </span>
                              <span className="font-medium text-orange-600">
                                {daysToMaturity} días
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {invoice.currentBid && (
                        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-blue-900">
                              Mejor oferta actual:
                            </span>
                            <span className="text-lg font-bold text-blue-600">
                              {invoice.currentBid}%
                            </span>
                          </div>
                          <Progress
                            value={
                              (invoice.currentBid / campaign.maxDiscountRate) *
                              100
                            }
                            className="mt-2 h-2"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Tu Oferta de Descuento (%)
                          </label>
                          <div className="relative">
                            <Input
                              type="number"
                              min={campaign.minDiscountRate}
                              max={campaign.maxDiscountRate}
                              step="0.1"
                              placeholder={`${campaign.minDiscountRate} - ${campaign.maxDiscountRate}%`}
                              value={bids[invoice.id] || ""}
                              onChange={(e) =>
                                handleBidChange(invoice.id, e.target.value)
                              }
                              className="pr-8"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                              %
                            </span>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <p className="text-sm font-medium text-gray-700">
                            Descuento en Monto
                          </p>
                          <p className="text-2xl font-bold text-green-600">
                            $
                            {bidRate > 0
                              ? calculateDiscount(
                                  invoice.amount,
                                  bidRate
                                ).toLocaleString(undefined, {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })
                              : "0.00"}
                          </p>
                          <p className="text-xs text-gray-500">
                            Recibirás: $
                            {(
                              invoice.amount -
                              calculateDiscount(invoice.amount, bidRate)
                            ).toLocaleString(undefined, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <p className="text-sm font-medium text-gray-700">
                            TAE Estimada
                          </p>
                          <p className="text-2xl font-bold text-purple-600">
                            {estimatedAPR > 0
                              ? estimatedAPR.toFixed(2)
                              : "0.00"}
                            %
                          </p>
                          <p className="text-xs text-gray-500">
                            Tasa Anual Equivalente
                          </p>
                        </div>
                      </div>

                      <div className="flex justify-end mt-4">
                        <Button
                          className="bg-green-600 hover:bg-green-700"
                          disabled={!bids[invoice.id]}
                        >
                          Enviar Oferta
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="mybids">
          <Card className="p-12 text-center">
            <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No has enviado ofertas aún
            </h3>
            <p className="text-gray-600">
              Comienza a hacer ofertas en las facturas disponibles
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
