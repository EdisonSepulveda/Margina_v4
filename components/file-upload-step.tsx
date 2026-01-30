"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Cloud, Upload } from "lucide-react"

interface FileUploadStepProps {
  uploadedFile: File | null
  onFileUpload: (file: File) => void
  onNext: () => void
  onBack: () => void
}

export function FileUploadStep({ uploadedFile, onFileUpload, onNext, onBack }: FileUploadStepProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    if (
      file &&
      (file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
        file.type === "application/vnd.ms-excel")
    ) {
      onFileUpload(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFileSelect(file)
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Paso 1</h1>
        <h2 className="text-xl text-gray-700">Subir archivo de factura</h2>
      </div>

      <Card className="mb-8">
        <CardContent className="p-12">
          <div
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
              isDragOver ? "border-green-400 bg-green-50" : "border-gray-300 hover:border-gray-400"
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <Cloud className="w-8 h-8 text-blue-600" />
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Importar Facturas</h3>
                <p className="text-gray-600 mb-4">
                  Por favor, suba su archivo de Excel (.xlsx, .xls). El tamaño máximo del archivo es de 2 MB.
                </p>

                {uploadedFile ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                    <p className="text-green-800 font-medium">Archivo subido: {uploadedFile.name}</p>
                    <p className="text-green-600 text-sm">Tamaño: {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                ) : null}

                <Button onClick={handleUploadClick} className="bg-gray-600 hover:bg-gray-700 text-white">
                  <Upload className="w-4 h-4 mr-2" />
                  Importar archivo
                </Button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls"
                  onChange={handleFileInputChange}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Atrás
        </Button>

        <Button onClick={onNext} disabled={!uploadedFile} className="bg-green-600 hover:bg-green-700">
          Siguiente
        </Button>
      </div>
    </div>
  )
}
