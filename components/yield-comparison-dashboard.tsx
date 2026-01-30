"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  PieChart,
  AlertTriangle,
} from "lucide-react"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

// Mock data for yield comparison
const yieldComparisonData = [
  { month: "Ene", dynamo: 4.2, bankDeposit: 2.1, govBonds: 6.5, factoring: 12.0 },
  { month: "Feb", dynamo: 4.5, bankDeposit: 2.1, govBonds: 6.3, factoring: 11.8 },
  { month: "Mar", dynamo: 4.8, bankDeposit: 2.2, govBonds: 6.4, factoring: 12.2 },
  { month: "Abr", dynamo: 5.1, bankDeposit: 2.3, govBonds: 6.6, factoring: 12.5 },
  { month: "May", dynamo: 5.3, bankDeposit: 2.3, govBonds: 6.5, factoring: 12.3 },
  { month: "Jun", dynamo: 5.6, bankDeposit: 2.4, govBonds: 6.7, factoring: 12.8 },
]

const performanceMetrics = [
  {
    name: "Descuento Dinámico (Dynamo)",
    yield: 5.6,
    liquidity: 95,
    risk: 15,
    flexibility: 90,
    color: "#10b981",
  },
  {
    name: "Depósitos Bancarios",
    yield: 2.4,
    liquidity: 70,
    risk: 5,
    flexibility: 30,
    color: "#3b82f6",
  },
  {
    name: "Bonos del Gobierno RD",
    yield: 6.7,
    liquidity: 60,
    risk: 20,
    flexibility: 40,
    color: "#8b5cf6",
  },
  {
    name: "Factoring Tradicional",
    yield: 12.8,
    liquidity: 85,
    risk: 45,
    flexibility: 70,
    color: "#ef4444",
  },
]

const radarData = [
  {
    metric: "Rendimiento",
    dynamo: 70,
    deposits: 30,
    bonds: 85,
    factoring: 100,
  },
  {
    metric: "Liquidez",
    dynamo: 95,
    deposits: 70,
    bonds: 60,
    factoring: 85,
  },
  {
    metric: "Riesgo Bajo",
    dynamo: 85,
    deposits: 95,
    bonds: 80,
    factoring: 55,
  },
  {
    metric: "Flexibilidad",
    dynamo: 90,
    deposits: 30,
    bonds: 40,
    factoring: 70,
  },
  {
    metric: "Control",
    dynamo: 95,
    deposits: 20,
    bonds: 30,
    factoring: 40,
  },
]

const monthlyPerformance = [
  { month: "Ene", deployed: 450000, earned: 1575, savings: 1300 },
  { month: "Feb", deployed: 520000, earned: 1950, savings: 1600 },
  { month: "Mar", deployed: 610000, earned: 2440, savings: 2100 },
  { month: "Abr", deployed: 580000, earned: 2465, savings: 2000 },
  { month: "May", deployed: 650000, earned: 2873, savings: 2350 },
  { month: "Jun", deployed: 720000, earned: 3360, savings: 2800 },
]

export function YieldComparisonDashboard() {
  const currentYield = 5.6
  const marketAverage = 4.5
  const improvement = ((currentYield - marketAverage) / marketAverage) * 100

  return (
    <div className="space-y-6">
      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-green-900">
              Rendimiento Promedio
            </p>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-green-700">{currentYield}%</p>
          <p className="text-sm text-green-600 mt-1">TAE anualizada</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">
              vs. Depósitos Bancarios
            </p>
            <Badge className="bg-green-100 text-green-800">
              +{improvement.toFixed(1)}%
            </Badge>
          </div>
          <p className="text-3xl font-bold text-gray-900">+3.2%</p>
          <p className="text-sm text-gray-600 mt-1">Puntos porcentuales</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">
              Ganancia Mensual
            </p>
            <DollarSign className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">$3,360</p>
          <p className="text-sm text-green-600 mt-1">+17% vs. mes anterior</p>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm font-medium text-gray-600">Capital Activo</p>
            <BarChart3 className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">$720K</p>
          <p className="text-sm text-gray-600 mt-1">Desplegado este mes</p>
        </Card>
      </div>

      <Tabs defaultValue="comparison" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="comparison">Comparación de Rendimiento</TabsTrigger>
          <TabsTrigger value="performance">Desempeño Mensual</TabsTrigger>
          <TabsTrigger value="analysis">Análisis Multifactorial</TabsTrigger>
        </TabsList>

        <TabsContent value="comparison" className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Comparación de Rendimientos
                </h3>
                <p className="text-sm text-gray-600">
                  TAE (Tasa Anual Equivalente) por tipo de instrumento
                </p>
              </div>
              <Badge variant="outline" className="text-xs">
                Últimos 6 meses
              </Badge>
            </div>

            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={yieldComparisonData}>
                <defs>
                  <linearGradient id="colorDynamo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="colorDeposit"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorBonds" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" label={{ value: 'TAE (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="dynamo"
                  name="Descuento Dinámico"
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorDynamo)"
                />
                <Area
                  type="monotone"
                  dataKey="bankDeposit"
                  name="Depósitos Bancarios"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorDeposit)"
                />
                <Area
                  type="monotone"
                  dataKey="govBonds"
                  name="Bonos Gobierno RD"
                  stroke="#8b5cf6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorBonds)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Comparison Table */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Resumen Comparativo
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Instrumento
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Rendimiento
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Liquidez
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Riesgo
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Ventaja
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="bg-green-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-green-500" />
                        <span className="font-medium text-gray-900">
                          Descuento Dinámico (Dynamo)
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-bold text-green-600">
                        5.6%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className="bg-green-100 text-green-800">
                        Muy Alta
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className="bg-green-100 text-green-800">
                        Bajo
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      Control total, flexibilidad
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-blue-500" />
                        <span className="font-medium text-gray-900">
                          Depósitos Bancarios
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-bold text-gray-900">
                        2.4%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline">Media</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge className="bg-green-100 text-green-800">
                        Muy Bajo
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      Seguridad, FOGADE
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full bg-purple-500" />
                        <span className="font-medium text-gray-900">
                          Bonos del Gobierno RD
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-lg font-bold text-gray-900">
                        6.7%
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline">Media-Baja</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline">Medio</Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      Rendimiento estable
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Desempeño Operacional Mensual
            </h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={monthlyPerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  stroke="#6b7280"
                  label={{ value: 'Capital ($)', angle: -90, position: 'insideLeft' }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#6b7280"
                  label={{ value: 'Ganancia ($)', angle: 90, position: 'insideRight' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "white",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar
                  yAxisId="left"
                  dataKey="deployed"
                  name="Capital Desplegado"
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  yAxisId="right"
                  dataKey="earned"
                  name="Ganancia Generada"
                  fill="#10b981"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  yAxisId="right"
                  dataKey="savings"
                  name="Ahorro vs. Depósitos"
                  fill="#8b5cf6"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Capital Total Utilizado</p>
                  <p className="text-2xl font-bold text-gray-900">$3.55M</p>
                </div>
              </div>
              <p className="text-sm text-green-600">+28% vs. trimestre anterior</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <DollarSign className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Ganancia Acumulada</p>
                  <p className="text-2xl font-bold text-gray-900">$14,663</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">Últimos 6 meses</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <PieChart className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Ahorro Total</p>
                  <p className="text-2xl font-bold text-gray-900">$12,150</p>
                </div>
              </div>
              <p className="text-sm text-gray-600">vs. depósitos bancarios</p>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Análisis Multifactorial
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Comparación integral considerando rendimiento, liquidez, riesgo,
              flexibilidad y control
            </p>

            <ResponsiveContainer width="100%" height={500}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="metric"
                  tick={{ fill: "#6b7280", fontSize: 12 }}
                />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar
                  name="Descuento Dinámico"
                  dataKey="dynamo"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Radar
                  name="Depósitos"
                  dataKey="deposits"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Radar
                  name="Bonos"
                  dataKey="bonds"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6 bg-blue-50 border-blue-200">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-blue-900 mb-2">
                  Insight Clave
                </h4>
                <p className="text-sm text-blue-800">
                  El descuento dinámico a través de Dynamo ofrece el mejor
                  balance entre rendimiento (5.6% TAE), liquidez (95% disponible
                  en 48h), y control total sobre las operaciones. Comparado con
                  depósitos bancarios tradicionales, genera{" "}
                  <strong>+133% más rendimiento</strong> con un perfil de riesgo
                  similar, gracias a que opera con sus propios proveedores
                  verificados.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
