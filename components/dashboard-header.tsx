"use client"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, User, Settings, LogOut } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function DashboardHeader() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path
  }

  return (
    <header className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/dashboard" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
                  <path d="M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2zm0 4h18v2H3v-2z" />
                  <path d="M7 7l5 5-5 5V7z" />
                </svg>
              </div>
              <span className="text-xl font-bold">MARGINA</span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link
              href="/dashboard"
              className={`px-3 py-2 text-sm font-medium border-b-2 ${
                isActive("/dashboard")
                  ? "text-white border-green-400"
                  : "text-gray-300 border-transparent hover:text-white"
              }`}
            >
              Tablero
            </Link>
            <Link
              href="/campaigns"
              className={`px-3 py-2 text-sm font-medium border-b-2 ${
                pathname?.startsWith("/campaigns")
                  ? "text-white border-green-400"
                  : "text-gray-300 border-transparent hover:text-white"
              }`}
            >
              Campañas
            </Link>
            <Link
              href="/suppliers"
              className={`px-3 py-2 text-sm font-medium border-b-2 ${
                pathname?.startsWith("/suppliers")
                  ? "text-white border-green-400"
                  : "text-gray-300 border-transparent hover:text-white"
              }`}
            >
              Proveedores
            </Link>
            <Link
              href="/analytics"
              className={`px-3 py-2 text-sm font-medium border-b-2 ${
                isActive("/analytics")
                  ? "text-white border-green-400"
                  : "text-gray-300 border-transparent hover:text-white"
              }`}
            >
              Análisis
            </Link>
          </nav>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-white hover:text-green-400 hover:bg-slate-700">
                <div className="flex items-center space-x-2">
                  <div className="text-right">
                    <div className="text-sm font-medium">John Doe</div>
                    <div className="text-xs text-gray-300">johndoe@gmail.com</div>
                  </div>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuItem>
                <User className="w-4 h-4 mr-2" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="w-4 h-4 mr-2" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
