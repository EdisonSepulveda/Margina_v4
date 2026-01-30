"use client"

import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"

interface FieldMappingStepProps {
  fieldMappings: Record<string, string>
  onMappingChange: (mappings: Record<string, string>) => void
  onNext: () => void
  onBack: () => void
}

export function FieldMappingStep({ fieldMappings, onMappingChange, onNext, onBack }: FieldMappingStepProps) {
  const providerFields = [
    { key: "company", label: "Compañía", required: true },
    { key: "rnc", label: "RNC", required: true },
    { key: "erpCode", label: "Código ERP", required: false },
    { key: "contactName", label: "Nombre de contacto", required: false },
    { key: "email", label: "Correo electrónico", required: false },
    { key: "phone", label: "Teléfono", required: false },
    { key: "category", label: "Categoría", required: false },
  ]

  const csvColumns = [
    "Nombre",
    "Código",
    "Código ERP",
    "Nombre de contacto",
    "Correo electrónico",
    "Teléfono",
    "Categoría",
  ]

  const sampleData = [
    "Grupo Electromecánico SRL; Print & Office RD SRL",
    "1-02-34567-8; 1-02-34567-9",
    "1234 5678",
    "John Doe; María Smith",
    "john.doe@example.com; maria.smith@example.com",
    "809-555-1234; 829-555-4567",
    "Papelería; Limpieza",
  ]

  const handleMappingChange = (fieldKey: string, columnValue: string) => {
    const newMappings = { ...fieldMappings, [fieldKey]: columnValue }
    onMappingChange(newMappings)
  }

  const hasRncError = fieldMappings.rnc === "Código"

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Paso 3</h1>
        <h2 className="text-xl text-gray-700">Asignación de campos de factura</h2>
      </div>

      {hasRncError && (
        <Alert className="mb-6 border-red-200 bg-red-50">
          <AlertTriangle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            La columna seleccionada para el campo RNC no tiene el formato correcto.
          </AlertDescription>
        </Alert>
      )}

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
        <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 border-b border-gray-200 text-sm font-medium text-gray-700">
          <div>Campos del proveedor</div>
          <div>Columnas CSV</div>
          <div>Datos de ejemplo CSV</div>
        </div>

        <div className="divide-y divide-gray-200">
          {providerFields.map((field, index) => (
            <div key={field.key} className="grid grid-cols-3 gap-4 p-4 items-center">
              <div className="text-sm text-gray-900">{field.label}</div>

              <div>
                <Select
                  value={fieldMappings[field.key] || ""}
                  onValueChange={(value) => handleMappingChange(field.key, value)}
                >
                  <SelectTrigger
                    className={`w-full ${
                      field.key === "rnc" && fieldMappings.rnc === "Código" ? "border-red-300 bg-red-50" : ""
                    }`}
                  >
                    <SelectValue placeholder="Selecciona una columna" />
                  </SelectTrigger>
                  <SelectContent>
                    {csvColumns.map((column) => (
                      <SelectItem key={column} value={column}>
                        {column}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="text-sm text-gray-600">{sampleData[index] || ""}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Atrás
        </Button>

        <Button onClick={onNext} className="bg-green-600 hover:bg-green-700">
          Siguiente
        </Button>
      </div>
    </div>
  )
}
