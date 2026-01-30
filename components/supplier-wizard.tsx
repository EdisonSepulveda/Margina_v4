"use client"

import { useState } from "react"
import { X, Upload, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"

const steps = [
  { id: 1, name: "Subir archivo de proveedores", completed: true },
  { id: 2, name: "Asignación de campos de proveedor", completed: false },
  { id: 3, name: "Revisar y confirmar", completed: false },
]

export function SupplierWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  return (
    <div className="flex gap-8">
      {/* Sidebar */}
      <div className="w-80 flex-shrink-0">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Añadir Proveedor</h2>
            <Link href="/suppliers">
              <Button variant="ghost" size="icon">
                <X className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-start gap-3">
                <div
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full ${
                    step.id === currentStep
                      ? "bg-green-600 text-white"
                      : step.completed
                      ? "bg-green-600 text-white"
                      : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step.completed && step.id !== currentStep ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <span className="text-sm font-medium">{step.id}</span>
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`text-sm font-medium ${
                      step.id === currentStep
                        ? "text-gray-900"
                        : "text-gray-500"
                    }`}
                  >
                    {step.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <Card className="p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Paso {currentStep}</h2>
            <p className="text-lg text-gray-900">
              {steps[currentStep - 1].name}
            </p>
          </div>

          {currentStep === 1 && (
            <div className="space-y-6">
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center ${
                  dragActive
                    ? "border-green-600 bg-green-50"
                    : "border-gray-300 bg-gray-50"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <div className="flex flex-col items-center justify-center">
                  <Upload className="h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Importar Proveedores
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Por favor, sube un archivo de Excel, CSV, XML. El
                    <br />
                    tamaño máximo del archivo es de 2 MB.
                  </p>

                  <label htmlFor="file-upload">
                    <Button
                      variant="outline"
                      className="cursor-pointer"
                      asChild
                    >
                      <span>
                        Importar archivo
                        <Upload className="ml-2 h-4 w-4" />
                      </span>
                    </Button>
                  </label>
                  <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept=".xlsx,.xls,.csv,.xml"
                    onChange={handleFileChange}
                  />

                  {file && (
                    <div className="mt-4 text-sm text-gray-700">
                      Archivo seleccionado: <strong>{file.name}</strong>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  className="bg-green-600 hover:bg-green-700"
                  disabled={!file}
                  onClick={() => setCurrentStep(2)}
                >
                  Siguiente
                </Button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <FieldMappingStep
              onNext={() => setCurrentStep(3)}
              onBack={() => setCurrentStep(1)}
            />
          )}

          {currentStep === 3 && (
            <ReviewStep onBack={() => setCurrentStep(2)} />
          )}
        </Card>
      </div>
    </div>
  )
}

function FieldMappingStep({
  onNext,
  onBack,
}: {
  onNext: () => void
  onBack: () => void
}) {
  return (
    <div className="space-y-6">
      <p className="text-gray-600">
        Mapee los campos de su archivo con los campos requeridos del sistema.
      </p>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>RNC/Cédula *</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
          <div>
            <Label>Nombre del Proveedor *</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Email de Contacto *</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
          <div>
            <Label>Teléfono</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Dirección</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
          <div>
            <Label>Categoría</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Cuenta Bancaria</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
          <div>
            <Label>Banco</Label>
            <Input placeholder="Seleccionar campo" />
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Atrás
        </Button>
        <Button className="bg-green-600 hover:bg-green-700" onClick={onNext}>
          Siguiente
        </Button>
      </div>
    </div>
  )
}

function ReviewStep({ onBack }: { onBack: () => void }) {
  return (
    <div className="space-y-6">
      <p className="text-gray-600">
        Revise la información de los proveedores antes de confirmar.
      </p>

      <div className="border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                RNC
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Nombre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Categoría
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr>
              <td className="px-6 py-4 text-sm text-gray-900">
                130-12345-6
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                Proveedor Demo S.A.
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                contacto@demo.com
              </td>
              <td className="px-6 py-4 text-sm text-gray-900">
                Servicios
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-blue-900">
              Vista previa de importación
            </p>
            <p className="text-sm text-blue-700 mt-1">
              Se importarán 1 proveedores. Haga clic en confirmar para
              completar el proceso.
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Atrás
        </Button>
        <Link href="/suppliers">
          <Button className="bg-green-600 hover:bg-green-700">
            Confirmar e Importar
          </Button>
        </Link>
      </div>
    </div>
  )
}
