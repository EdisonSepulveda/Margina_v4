"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ReviewConfirmStepProps {
  selectedCampaign: string | null
  uploadedFile: File | null
  fieldMappings: Record<string, string>
  onBack: () => void
}

export function ReviewConfirmStep({ selectedCampaign, uploadedFile, fieldMappings, onBack }: ReviewConfirmStepProps) {
  const invoices = [
    {
      ncf: "B0100001234",
      issueDate: "2025-04-01",
      dueDate: "2025-05-01",
      amount: "150,000.00",
      supplierCode: "SUP-001",
      currency: "DOP",
    },
    {
      ncf: "B0100001234",
      issueDate: "2025-04-01",
      dueDate: "2025-05-01",
      amount: "150,000.00",
      supplierCode: "SUP-001",
      currency: "DOP",
    },
    {
      ncf: "B0100001234",
      issueDate: "2025-04-01",
      dueDate: "2025-05-01",
      amount: "150,000.00",
      supplierCode: "SUP-001",
      currency: "DOP",
    },
    {
      ncf: "B0100001234",
      issueDate: "2025-04-01",
      dueDate: "2025-05-01",
      amount: "150,000.00",
      supplierCode: "SUP-001",
      currency: "DOP",
    },
    {
      ncf: "B0100001234",
      issueDate: "2025-04-01",
      dueDate: "2025-05-01",
      amount: "150,000.00",
      supplierCode: "SUP-001",
      currency: "DOP",
    },
  ]

  const campaignDetails = {
    name: "Q2-2025 Campaign",
    availableAmount: "500,000.00",
    currency: "USD",
    supplierType: "Construction, Tech",
    projectedDisbursementDate: "2025-06-15",
    supplierSize: "Q2-2025 Campaign",
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Paso 4</h1>
        <h2 className="text-xl text-gray-700">Revisar y confirmar</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Campaign Details */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Detalles de la Campaña</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Nombre de campaña</span>
                <div className="font-medium">{campaignDetails.name}</div>
              </div>
              <div>
                <span className="text-gray-600">Monto disponible</span>
                <div className="font-medium">{campaignDetails.availableAmount}</div>
              </div>
              <div>
                <span className="text-gray-600">Projected Disbursement Date</span>
                <div className="font-medium">{campaignDetails.projectedDisbursementDate}</div>
              </div>
              <div>
                <span className="text-gray-600">Moneda</span>
                <div className="font-medium">{campaignDetails.currency}</div>
              </div>
              <div>
                <span className="text-gray-600">Tamaño del suplidor</span>
                <div className="font-medium">{campaignDetails.supplierSize}</div>
              </div>
              <div>
                <span className="text-gray-600">Projected Disbursement Date</span>
                <div className="font-medium">{campaignDetails.projectedDisbursementDate}</div>
              </div>
              <div>
                <span className="text-gray-600">Tipo de suplidor</span>
                <div className="font-medium">{campaignDetails.supplierType}</div>
              </div>
              <div>
                <span className="text-gray-600">Supplier Size</span>
                <div className="font-medium">{campaignDetails.supplierSize}</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* File Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Archivo Subido</CardTitle>
          </CardHeader>
          <CardContent>
            {uploadedFile && (
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="text-gray-600">Nombre del archivo:</span>
                  <div className="font-medium">{uploadedFile.name}</div>
                </div>
                <div className="text-sm">
                  <span className="text-gray-600">Tamaño:</span>
                  <div className="font-medium">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-lg">Facturas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">NCF</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Issue Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Due Date</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Supplier Code</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Moneda</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{invoice.ncf}</td>
                    <td className="py-3 px-4">{invoice.issueDate}</td>
                    <td className="py-3 px-4">{invoice.dueDate}</td>
                    <td className="py-3 px-4">{invoice.amount}</td>
                    <td className="py-3 px-4">{invoice.supplierCode}</td>
                    <td className="py-3 px-4">{invoice.currency}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Atrás
        </Button>

        <div className="flex space-x-4">
          <Button variant="outline" className="bg-green-600 text-white hover:bg-green-700">
            Cargar y actualizar registros existentes
          </Button>
          <Button className="bg-green-600 hover:bg-green-700">Cargar e ignorar registros duplicados</Button>
        </div>
      </div>
    </div>
  )
}
