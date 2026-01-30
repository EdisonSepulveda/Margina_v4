"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function DashboardCharts() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="space-y-1">
          <Select defaultValue="ytd">
            <SelectTrigger className="w-24 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ytd">YTD</SelectItem>
              <SelectItem value="mtd">MTD</SelectItem>
              <SelectItem value="qtd">QTD</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Select defaultValue="usd">
            <SelectTrigger className="w-40 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="usd">Total en monto USD</SelectItem>
              <SelectItem value="percentage">Total en porcentaje</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center h-64 mb-6">
          {/* Donut Chart Placeholder */}
          <div className="relative w-48 h-48">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Background circle */}
              <circle cx="50" cy="50" r="35" fill="none" stroke="#e5e7eb" strokeWidth="8" />
              {/* Green arc (Total suscrito) */}
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke="#16a34a"
                strokeWidth="8"
                strokeDasharray="110 220"
                strokeDashoffset="0"
                className="transition-all duration-300"
              />
              {/* Navy arc (Total Desembolso) */}
              <circle
                cx="50"
                cy="50"
                r="35"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="8"
                strokeDasharray="110 220"
                strokeDashoffset="-110"
                className="transition-all duration-300"
              />
            </svg>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-900 rounded-full"></div>
              <span className="text-sm text-gray-600">Total Desembolso</span>
            </div>
            <span className="text-sm font-semibold">2,000,000 USD</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Total suscrito</span>
            </div>
            <span className="text-sm font-semibold">25,000,000 USD</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
