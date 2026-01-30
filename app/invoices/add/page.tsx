"use client"

import { useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { InvoiceWizardSidebar } from "@/components/invoice-wizard-sidebar"
import { CampaignSelectionStep } from "@/components/campaign-selection-step"
import { FileUploadStep } from "@/components/file-upload-step"
import { FieldMappingStep } from "@/components/field-mapping-step"
import { ReviewConfirmStep } from "@/components/review-confirm-step"

export default function AddInvoicesPage() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [fieldMappings, setFieldMappings] = useState<Record<string, string>>({})

  const steps = [
    { number: 1, title: "Selección de la campaña", completed: currentStep > 1 },
    { number: 2, title: "Subir archivo de factura", completed: currentStep > 2 },
    { number: 3, title: "Asignación de campos de factura", completed: currentStep > 3 },
    { number: 4, title: "Revisar y confirmar", completed: false },
  ]

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <CampaignSelectionStep
            selectedCampaign={selectedCampaign}
            onSelectCampaign={setSelectedCampaign}
            onNext={handleNext}
          />
        )
      case 2:
        return (
          <FileUploadStep
            uploadedFile={uploadedFile}
            onFileUpload={setUploadedFile}
            onNext={handleNext}
            onBack={handleBack}
          />
        )
      case 3:
        return (
          <FieldMappingStep
            fieldMappings={fieldMappings}
            onMappingChange={setFieldMappings}
            onNext={handleNext}
            onBack={handleBack}
          />
        )
      case 4:
        return (
          <ReviewConfirmStep
            selectedCampaign={selectedCampaign}
            uploadedFile={uploadedFile}
            fieldMappings={fieldMappings}
            onBack={handleBack}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />

      <div className="flex">
        <InvoiceWizardSidebar steps={steps} currentStep={currentStep} />

        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">{renderCurrentStep()}</div>
        </main>
      </div>
    </div>
  )
}
