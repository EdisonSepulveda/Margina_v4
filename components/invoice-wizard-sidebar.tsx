import { X, Check } from "lucide-react"
import Link from "next/link"

interface Step {
  number: number
  title: string
  completed: boolean
}

interface InvoiceWizardSidebarProps {
  steps: Step[]
  currentStep: number
}

export function InvoiceWizardSidebar({ steps, currentStep }: InvoiceWizardSidebarProps) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-lg font-semibold text-gray-900">Añadir Facturas</h2>
          <Link href="/campaigns">
            <X className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
          </Link>
        </div>

        <div className="space-y-6">
          {steps.map((step) => (
            <div key={step.number} className="flex items-start space-x-4">
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step.completed
                    ? "bg-green-600 text-white"
                    : step.number === currentStep
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-600"
                }`}
              >
                {step.completed ? <Check className="w-4 h-4" /> : step.number}
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium ${
                    step.number === currentStep ? "text-gray-900" : step.completed ? "text-gray-700" : "text-gray-500"
                  }`}
                >
                  {step.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
