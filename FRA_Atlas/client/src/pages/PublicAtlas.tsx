import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useNavigate } from "react-router-dom"
import { getDashboardStats } from "@/api/fra"
import {
  Map,
  BarChart3,
  PieChart,
  TrendingUp,
  Download,
  FileText,
  Users,
  TreePine,
  Home,
  LogIn,
  Globe
} from "lucide-react"

interface PublicStats {
  totalClaims: number
  approvedClaims: number
  pendingClaims: number
  totalAssets: number
}

export function PublicAtlas() {
  const [stats, setStats] = useState<PublicStats | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPublicStats = async () => {
      try {
        console.log('Fetching public statistics...')
        const response = await getDashboardStats() as PublicStats
        setStats(response)
        console.log('Public statistics loaded successfully')
      } catch (error) {
        console.error('Error fetching public stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPublicStats()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="text-muted-foreground">Loading FRA Atlas...</p>
        </div>
      </div>
    )
  }

  const stateData = [
    { name: 'Madhya Pradesh', claims: 5420, approved: 3890, color: 'bg-emerald-500' },
    { name: 'Chhattisgarh', claims: 4230, approved: 2940, color: 'bg-blue-500' },
    { name: 'Odisha', claims: 3890, approved: 2680, color: 'bg-purple-500' },
    { name: 'Jharkhand', claims: 1880, approved: 1420, color: 'bg-orange-500' }
  ]

  return (
    <div className="space-y-8 p-6">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Forest Rights Act Atlas
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive visualization of Forest Rights Act claims, approvals, and asset mapping across India.
            Explore public data and insights from our interactive atlas.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => navigate("/login")}
            className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-8 py-6 text-lg"
          >
            <LogIn className="h-6 w-6 mr-3" />
            Login for Full Access
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-6 text-lg border-2"
          >
            <Download className="h-6 w-6 mr-3" />
            Download Reports
          </Button>
        </div>
      </div>

      {/* Public Statistics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border-emerald-200 dark:border-emerald-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
              Total FRA Claims
            </CardTitle>
            <FileText className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">
              {stats?.totalClaims.toLocaleString() || '0'}
            </div>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              Across all states
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-blue-700 dark:text-blue-300">
              Approved Claims
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">
              {stats?.approvedClaims.toLocaleString() || '0'}
            </div>
            <p className="text-xs text-blue-600 dark:text-blue-400">
              {stats ? Math.round((stats.approvedClaims / stats.totalClaims) * 100) : 0}% approval rate
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-purple-700 dark:text-purple-300">
              Assets Mapped
            </CardTitle>
            <Map className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-900 dark:text-purple-100">
              {stats?.totalAssets.toLocaleString() || '0'}
            </div>
            <p className="text-xs text-purple-600 dark:text-purple-400">
              Farmland, forest & water bodies
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-700 dark:text-orange-300">
              States Covered
            </CardTitle>
            <Globe className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-900 dark:text-orange-100">
              12
            </div>
            <p className="text-xs text-orange-600 dark:text-orange-400">
              Major tribal states
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Public Map Preview */}
      <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Map className="h-6 w-6 mr-3 text-emerald-600" />
            Public FRA Atlas Map
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative h-96 bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-slate-700 dark:to-slate-600 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex items-center justify-center">
            <div className="text-center space-y-4">
              <Map className="h-16 w-16 mx-auto text-emerald-600" />
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Interactive Map Preview</h3>
                <p className="text-muted-foreground max-w-md">
                  This is a simplified view of the FRA Atlas. Login to access the full interactive map with detailed layers,
                  filtering options, and DSS recommendations.
                </p>
              </div>
              <Button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600"
              >
                <LogIn className="h-4 w-4 mr-2" />
                Access Full Map
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Public Charts and Reports */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* State-wise Claims Chart */}
        <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
              Claims by State
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {stateData.map((state, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{state.name}</span>
                  <span className="text-muted-foreground">
                    {state.approved}/{state.claims} ({Math.round((state.approved/state.claims)*100)}%)
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3">
                  <div
                    className={`${state.color} h-3 rounded-full transition-all duration-500`}
                    style={{ width: `${(state.approved/state.claims)*100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Land Use Distribution */}
        <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center">
              <PieChart className="h-5 w-5 mr-2 text-purple-600" />
              Asset Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-lg">
                <TreePine className="h-8 w-8 mx-auto text-green-600 mb-2" />
                <div className="text-2xl font-bold text-green-900 dark:text-green-100">65%</div>
                <div className="text-xs text-green-600 dark:text-green-400">Forest Land</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/20 dark:to-yellow-800/20 rounded-lg">
                <Home className="h-8 w-8 mx-auto text-yellow-600 mb-2" />
                <div className="text-2xl font-bold text-yellow-900 dark:text-yellow-100">25%</div>
                <div className="text-xs text-yellow-600 dark:text-yellow-400">Agricultural</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 rounded-lg">
                <Users className="h-8 w-8 mx-auto text-blue-600 mb-2" />
                <div className="text-2xl font-bold text-blue-900 dark:text-blue-100">8%</div>
                <div className="text-xs text-blue-600 dark:text-blue-400">Habitation</div>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-900/20 dark:to-cyan-800/20 rounded-lg">
                <Map className="h-8 w-8 mx-auto text-cyan-600 mb-2" />
                <div className="text-2xl font-bold text-cyan-900 dark:text-cyan-100">2%</div>
                <div className="text-xs text-cyan-600 dark:text-cyan-400">Other</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Download Reports Section */}
      <Card className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800/50 dark:to-slate-700/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Download className="h-6 w-6 mr-3 text-indigo-600" />
            Public Reports
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Download pre-generated reports and summaries of FRA data across different regions and time periods.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-emerald-600" />
                <span className="font-medium">State Summary Report</span>
              </div>
              <p className="text-xs text-muted-foreground text-left">
                Comprehensive overview of FRA claims by state
              </p>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
              <div className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Approval Trends</span>
              </div>
              <p className="text-xs text-muted-foreground text-left">
                Historical data on claim approvals and trends
              </p>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-start space-y-2">
              <div className="flex items-center space-x-2">
                <Map className="h-5 w-5 text-purple-600" />
                <span className="font-medium">Asset Mapping Report</span>
              </div>
              <p className="text-xs text-muted-foreground text-left">
                Summary of mapped assets and land use patterns
              </p>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <div className="text-center py-12 space-y-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-bold">Ready to Explore More?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get full access to interactive maps, detailed analytics, AI-powered recommendations, and comprehensive data management tools.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => navigate("/register")}
            className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white px-8 py-4"
          >
            <Users className="h-5 w-5 mr-2" />
            Create Account
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate("/login")}
            className="px-8 py-4 border-2"
          >
            <LogIn className="h-5 w-5 mr-2" />
            Sign In
          </Button>
        </div>
      </div>
    </div>
  )
}