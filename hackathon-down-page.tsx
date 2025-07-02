import { Button } from "@/components/ui/button"
import { Home, AlertCircle, Clock, Mail } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="flex items-center justify-between p-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Home className="h-8 w-8 text-purple-400" />
          <span className="text-2xl font-bold text-white">Realyze</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Status Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <AlertCircle className="h-24 w-24 text-purple-400" />
              <div className="absolute -top-2 -right-2">
                <Clock className="h-8 w-8 text-orange-400" />
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 leading-tight">
              Hackathon Project
              <br />
              Temporarily Down
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Our AI-powered real estate platform is currently undergoing maintenance. We're working hard to get
              everything back up and running soon. You can check out our <a className="underline cursor-pointer hover:text-purple-100" href="https://youtu.be/GgbcCl3ACGs">demo here</a>
            </p>
          </div>

          {/* Status Details */}
          <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-4">What's happening?</h2>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                <span>Systems down due to limited OpenAI & Bright data credits</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span>Upgrading system to enable "Bring your own keys"</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span>System Architecture optimization</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-medium text-lg"
              disabled
            >
              <Clock className="w-5 h-5 mr-2" />
              Check Back Soon
            </Button>
            <a href="mailto:floounofficial@gmail.com">
              <Button
                variant="outline"
                className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-3 rounded-lg font-medium text-lg bg-transparent"
              >
                <Mail className="w-5 h-5 mr-2" />
                Message us
              </Button>
            </a>
          </div>
        </div>
      </main>

      {/* Announcement Section */}
      <div className="px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-8 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Meanwhile, Check Out Our Real Estate Agent Platform
            </h3>
            <p className="text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
              While we work on getting this hackathon project back online, discover our comprehensive real estate agent
              platform that helps agents streamline their workflow, manage clients, and close more deals efficiently.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://floo.com.ng" target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-lg font-medium text-lg">
                  <Home className="w-5 h-5 mr-2" />
                  Visit Floo Platform
                </Button>
              </a>
              <div className="text-sm text-gray-400">Transform your real estate business today</div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="absolue bottom-0 w-full p-6 text-center text-gray-500">
        <p>&copy; 2025 Real Agent CRM. Thanks for your patience!</p>
      </footer>
    </div>
  )
}
