import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Map as MapIcon,
  BarChart3,
  Users,
  FileText,
  TrendingUp,
  Globe,
  Info,
  Phone,
  Mail,
  ExternalLink
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { getDashboardStats } from '@/api/fra'
import { useToast } from '@/hooks/useToast'

interface PublicStats {
  totalClaims: number
  approvedClaims: number
  totalArea: number
  statesCount: number
}

export function PublicAtlas() {
  const [stats, setStats] = useState<PublicStats | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { toast } = useToast()

  useEffect(() => {
    console.log('PublicAtlas component mounted')
    loadPublicData()
  }, [])

  const loadPublicData = async () => {
    try {
      console.log('Loading public atlas data...')
      const data = await getDashboardStats()
      
      // Transform data for public view (remove sensitive information)
      setStats({
        totalClaims: (data as any).totalClaims,
        approvedClaims: (data as any).approvedClaims,
        totalArea: 125000, // Mock total area in hectares
        statesCount: 12 // Mock states count
      })
      
      console.log('Public data loaded successfully')
    } catch (error) {
      console.error('Error loading public data:', error)
      toast({
        title: "Error",
        description: "Failed to load public data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleLoginRedirect = () => {
    console.log('Redirecting to login for full access')
    navigate('/login')
  }

  const approvalRate = stats ? Math.round((stats.approvedClaims / stats.totalClaims) * 100) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-indigo-100">
      {/* Public Header */}
      <header className="bg-white/80 backdrop-blur-md border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Globe className="h-8 w-8 text-green-600" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  FRA Atlas Public Portal
                </h1>
                <p className="text-sm text-gray-600">Forest Rights Act Data Visualization</p>
              </div>
            </div>
            <Button onClick={handleLoginRedirect} className="bg-blue-600 hover:bg-blue-700">
              Login for Full Access
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Welcome Section */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-gray-900">
            Forest Rights Act Atlas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive visualization and analysis of Forest Rights Act implementation across India. 
            Explore claims data, success stories, and progress in recognizing forest rights of tribal communities.
          </p>
        </div>

        {/* Public Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Claims Processed</CardTitle>
              <FileText className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {loading ? '...' : stats?.totalClaims.toLocaleString()}
              </div>
              <p className="text-xs text-gray-600 mt-1">Across all states</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {loading ? '...' : `${approvalRate}%`}
              </div>
              <p className="text-xs text-gray-600 mt-1">Claims approved</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Area Recognized</CardTitle>
              <MapIcon className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {loading ? '...' : `${stats?.totalArea.toLocaleString()} ha`}
              </div>
              <p className="text-xs text-gray-600 mt-1">Forest rights granted</p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">States Covered</CardTitle>
              <Users className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">
                {loading ? '...' : stats?.statesCount}
              </div>
              <p className="text-xs text-gray-600 mt-1">Active implementations</p>
            </CardContent>
          </Card>
        </div>

        {/* Public Map Preview */}
        <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapIcon className="mr-2 h-5 w-5 text-green-600" />
              Interactive Map Preview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapIcon className="h-24 w-24 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">Public Map View</h3>
                <p className="text-gray-500 mb-4">
                  Basic visualization of FRA implementation across states
                </p>
                <Button onClick={handleLoginRedirect} variant="outline">
                  Login for Interactive Features
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Information Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* About FRA */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Info className="mr-2 h-5 w-5 text-blue-600" />
                About Forest Rights Act
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                The Forest Rights Act, 2006 recognizes and vests the forest rights and occupation 
                in forest land in forest dwelling Scheduled Tribes and other traditional forest dwellers.
              </p>
              <div className="space-y-2">
                <h4 className="font-medium">Key Provisions:</h4>
                <ul className="text-sm text-gray-600 space-y-1 ml-4">
                  <li>• Individual Forest Rights (IFR)</li>
                  <li>• Community Forest Rights (CFR)</li>
                  <li>• Community Forest Resource Rights</li>
                  <li>• Right to protect, regenerate and manage forests</li>
                </ul>
              </div>
              <Button variant="outline" className="w-full">
                <ExternalLink className="mr-2 h-4 w-4" />
                Learn More About FRA
              </Button>
            </CardContent>
          </Card>

          {/* How to Apply */}
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5 text-green-600" />
                How to Apply for Forest Rights
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Badge className="bg-blue-100 text-blue-800 mt-1">1</Badge>
                  <div>
                    <p className="font-medium">Submit Application</p>
                    <p className="text-sm text-gray-600">File application with Gram Sabha</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Badge className="bg-blue-100 text-blue-800 mt-1">2</Badge>
                  <div>
                    <p className="font-medium">Verification Process</p>
                    <p className="text-sm text-gray-600">Sub-Divisional Level Committee review</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Badge className="bg-blue-100 text-blue-800 mt-1">3</Badge>
                  <div>
                    <p className="font-medium">Final Approval</p>
                    <p className="text-sm text-gray-600">District Level Committee decision</p>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="w-full">
                <FileText className="mr-2 h-4 w-4" />
                Download Application Forms
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 border-0 shadow-lg text-white">
          <CardContent className="p-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold">Need Assistance?</h3>
              <p className="text-blue-100">
                Contact our support team for help with FRA applications and queries
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" />
                  <span>1800-XXX-XXXX</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" />
                  <span>support@fraatlas.gov.in</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-bold mb-4">FRA Atlas</h4>
              <p className="text-gray-400 text-sm">
                Comprehensive Forest Rights Act data visualization and management platform
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">About FRA</a></li>
                <li><a href="#" className="hover:text-white">Application Process</a></li>
                <li><a href="#" className="hover:text-white">Success Stories</a></li>
                <li><a href="#" className="hover:text-white">Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Government Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white">Ministry of Tribal Affairs</a></li>
                <li><a href="#" className="hover:text-white">Forest Department</a></li>
                <li><a href="#" className="hover:text-white">Tribal Welfare</a></li>
                <li><a href="#" className="hover:text-white">Digital India</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 Government of India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}