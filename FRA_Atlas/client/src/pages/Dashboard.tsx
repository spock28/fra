import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { useNavigate } from "react-router-dom"
import { useToast } from "@/hooks/useToast"
import { getDashboardStats, getUserMaps } from "@/api/fra"
import { 
  TrendingUp, 
  TrendingDown, 
  Map, 
  FileText, 
  Users, 
  Activity,
  Eye,
  Edit,
  Trash2,
  Calendar,
  MapPin
} from "lucide-react"
import { cn } from "@/lib/utils"

interface DashboardStats {
  totalClaims: number
  approvedClaims: number
  pendingClaims: number
  totalAssets: number
  recentActivity: Array<{
    id: string
    type: string
    description: string
    date: string
  }>
}

interface UserMap {
  _id: string
  name: string
  region: string
  createdAt: string
  thumbnail: string
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [userMaps, setUserMaps] = useState<UserMap[]>([])
  const [loading, setLoading] = useState(true)
  const [mapsLoading, setMapsLoading] = useState(true)
  const navigate = useNavigate()
  const { toast } = useToast()

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        console.log('Fetching dashboard data...')
        const statsResponse = await getDashboardStats()
        setStats(statsResponse as DashboardStats)
        console.log('Dashboard data loaded successfully')
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive"
        })
      } finally {
        setLoading(false)
      }
    }

    const fetchUserMaps = async () => {
      try {
        const mapsResponse = await getUserMaps()
        setUserMaps((mapsResponse as any).maps)
      } catch (error) {
        console.error('Error fetching user maps:', error)
      } finally {
        setMapsLoading(false)
      }
    }

    fetchDashboardData()
    fetchUserMaps()
  }, [toast])

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'claim_approved': return <TrendingUp className="h-4 w-4 text-green-500" />
      case 'asset_mapped': return <Map className="h-4 w-4 text-blue-500" />
      case 'data_upload': return <FileText className="h-4 w-4 text-purple-500" />
      case 'user_registered': return <Users className="h-4 w-4 text-orange-500" />
      default: return <Activity className="h-4 w-4 text-gray-500" />
    }
  }

  const StatCard = ({ title, value, icon: Icon, color, trend, isLoading }: any) => (
    <Card className={`${color} transform transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in fade-in-0 slide-in-from-bottom-4`}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-3 w-32" />
          </div>
        ) : (
          <>
            <div className="text-2xl font-bold">
              {typeof value === 'number' ? value.toLocaleString() : value}
            </div>
            {trend && (
              <p className="text-xs flex items-center mt-1">
                <TrendingUp className="h-3 w-3 mr-1" />
                {trend}
              </p>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )

  const approvalRate = stats ? Math.round((stats.approvedClaims / stats.totalClaims) * 100) : 0

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-500">
      {/* Welcome Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
          FRA Atlas Dashboard
        </h1>
        <p className="text-muted-foreground">
          Monitor Forest Rights Act claims, assets, and generate insights across regions
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total FRA Claims"
          value={stats?.totalClaims}
          icon={FileText}
          color="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
          trend="+12% from last month"
          isLoading={loading}
        />

        <StatCard
          title="Approval Rate"
          value={`${approvalRate}%`}
          icon={TrendingUp}
          color="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300"
          trend={`${stats?.approvedClaims.toLocaleString()} of ${stats?.totalClaims.toLocaleString()} approved`}
          isLoading={loading}
        />

        <StatCard
          title="Pending Claims"
          value={stats?.pendingClaims}
          icon={TrendingDown}
          color="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 border-orange-200 dark:border-orange-800 text-orange-700 dark:text-orange-300"
          trend="Awaiting review and approval"
          isLoading={loading}
        />

        <StatCard
          title="Total Assets"
          value={stats?.totalAssets}
          icon={Map}
          color="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300"
          trend="Mapped across all regions"
          isLoading={loading}
        />
      </div>

      {/* Main Action Button */}
      <div className="flex justify-center">
        <Button
          onClick={() => navigate('/atlas')}
          size="lg"
          className="bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 px-8 py-6 text-lg transform hover:scale-105"
        >
          <Map className="h-6 w-6 mr-3" />
          Open FRA Atlas Map
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="h-5 w-5 mr-2 text-emerald-600" />
              Recent Activity
            </CardTitle>
            <CardDescription>Latest updates and changes in the system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              [...Array(4)].map((_, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 rounded-lg">
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))
            ) : stats?.recentActivity.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No recent activity</p>
              </div>
            ) : (
              stats?.recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-colors duration-200">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {activity.description}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center mt-1">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(activity.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* My Asset Maps */}
        <Card className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Map className="h-5 w-5 mr-2 text-blue-600" />
              My Asset Maps
            </CardTitle>
            <CardDescription>Previously generated maps and analyses</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {mapsLoading ? (
              [...Array(3)].map((_, i) => (
                <div key={i} className="flex items-center space-x-3 p-3 rounded-lg">
                  <Skeleton className="w-16 h-12 rounded-md" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <div className="flex space-x-1">
                    <Skeleton className="h-8 w-8 rounded" />
                    <Skeleton className="h-8 w-8 rounded" />
                    <Skeleton className="h-8 w-8 rounded" />
                  </div>
                </div>
              ))
            ) : userMaps.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Map className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No maps created yet</p>
                <Button
                  variant="outline"
                  className="mt-2 hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-300 transition-colors"
                  onClick={() => navigate('/atlas')}
                >
                  Create Your First Map
                </Button>
              </div>
            ) : (
              userMaps.map((map) => (
                <div key={map._id} className="flex items-center space-x-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-600/50 transition-all duration-200 hover:shadow-md">
                  <div className="w-16 h-12 bg-gradient-to-br from-emerald-400 to-blue-500 rounded-md flex items-center justify-center shadow-sm">
                    <Map className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                      {map.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center">
                      <MapPin className="h-3 w-3 mr-1" />
                      {map.region} • {new Date(map.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-green-100 hover:text-green-600 transition-colors">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-100 transition-colors">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}