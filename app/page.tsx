import { LoginForm } from "@/components/login-form"
import Link from "next/link"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Left side - Login Form */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <LoginForm />
          <div className="text-center">
            <Link href="/dashboard" className="text-green-600 hover:text-green-700 text-sm">
              Go to Dashboard (Demo)
            </Link>
          </div>
        </div>
      </div>

      {/* Right side - Dashboard Preview */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-green-600 to-green-700 items-center justify-center p-8">
        <div className="max-w-lg text-center text-white">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-8">
            <img
              src="/dashboard-preview-with-charts-and-tables.png"
              alt="Dashboard Preview"
              className="w-full rounded-lg"
            />
          </div>
          <h2 className="text-3xl font-bold mb-4">The easiest way to manage your bills</h2>
          <p className="text-xl text-green-100">Join to Margina community now!</p>
        </div>
      </div>
    </div>
  )
}
