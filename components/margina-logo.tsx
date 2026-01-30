export function MarginaLogo() {
  return (
    <div className="flex items-center justify-center mb-8">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="currentColor">
            <path d="M3 3h18v2H3V3zm0 4h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2zm0 4h18v2H3v-2z" />
            <path d="M7 7l5 5-5 5V7z" />
          </svg>
        </div>
        <span className="text-2xl font-bold text-gray-900">MARGINA</span>
      </div>
    </div>
  )
}
