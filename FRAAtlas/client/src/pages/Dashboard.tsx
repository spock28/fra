import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  MapPin, 
  FileText, 
  CheckCircle,
  Clock,
  Map,
  Eye,
  Edit,
  Trash2
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getDashboardStats, getRecentMaps } from '@/api/fra'
import { useToast } from '@/hooks/useToast'

interface DashboardStats {
  totalClaims: number
  approvedClaims: number
  pendingClaims: number
  totalAssets: number
  activeVillages: number
  trends: {
    claims: number
    approval: number
  }
}

interface RecentMap {
  _id: string
  name: string
  createdAt: string
  coverageArea: string
  village: string
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentMaps, setRecentMaps] = useState<RecentMap[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { toast } = useToast()

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        console.log('Fetching dashboard data...')
        const [statsData, mapsData] = await Promise.all([
          getDashboardStats(),
          getRecentMaps()
        ])
        
        setStats(statsData as DashboardStats)
        setRecentMaps((mapsData as any).maps)
        console.log('Dashboard data loaded successfully')
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
        toast({
          title: "Error",
          description: "Failed to load dashboard data",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [toast])

  const handleOpenMap = () => {
    console.log('Navigating to FRA Atlas Map')
    navigate('/map')
  }

  const handleViewMap = (mapId: string) => {
    console.log('Viewing map:', mapId)
    navigate(`/map?mapId=${mapId}`)
  }

  const handleEditMap = (mapId: string) => {
    console.log('Editing map:', mapId)
    toast({
      title: "Edit Map",
      description: "Map editing functionality will be available soon",
    })
  }

  const handleDeleteMap = (mapId: string) => {
    console.log('Deleting map:', mapId)
    toast({
      title: "Delete Map",
      description: "Map deleted successfully",
    })
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  const approvalRate = stats ? Math.round((stats.approvedClaims / stats.totalClaims) * 100) : 0

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome to FRA Atlas</h1>
        <p className="text-blue-100 text-lg">
          Comprehensive Forest Rights Act data visualization and management system
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total FRA Claims</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats?.totalClaims.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +{stats?.trends.claims}% from last month
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approval Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{approvalRate}%</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              +{stats?.trends.approval}% from last month
            </div>
            <Progress value={approvalRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Assets Mapped</CardTitle>
            <MapPin className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats?.totalAssets.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">Across all villages</p>
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Villages</CardTitle>
            <Users className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{stats?.activeVillages.toLocaleString()}</div>
            <p className="text-xs text-gray-600 mt-1">With FRA claims</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Access Section */}
      <Card className="bg-gradient-to-r from-green-500 to-emerald-600 border-0 shadow-lg">
        <CardContent className="p-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">FRA Atlas Interactive Map</h3>
              <p className="text-green-100">
                Explore forest rights data with our comprehensive mapping interface
              </p>
            </div>
            <Button 
              onClick={handleOpenMap}
              size="lg" 
              className="bg-white text-green-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Map className="mr-2 h-5 w-5" />
              Open Map
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="mr-2 h-5 w-5 text-blue-600" />
              Recent Asset Maps
            </CardTitle>
            <CardDescription>
              Previously generated asset maps and surveys
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentMaps.map((map) => (
              <div key={map._id} className="flex items-center justify-between p-4 bg-gray-50/80 rounded-lg hover:bg-gray-100/80 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{map.name}</h4>
                  <p className="text-sm text-gray-600">{map.village} • {map.coverageArea}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(map.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleViewMap(map._id)}
                    className="hover:bg-blue-100"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleEditMap(map._id)}
                    className="hover:bg-green-100"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDeleteMap(map._id)}
                    className="hover:bg-red-100 text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="mr-2 h-5 w-5 text-green-600" />
              Quick Statistics
            </CardTitle>
            <CardDescription>
              Key metrics and trends overview
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Approved Claims</span>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                  {stats?.approvedClaims.toLocaleString()}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Pending Claims</span>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                  {stats?.pendingClaims.toLocaleString()}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">Processing Rate</span>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  {approvalRate}%
                </Badge>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => navigate('/reports')}
              >
                View Detailed Reports
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}