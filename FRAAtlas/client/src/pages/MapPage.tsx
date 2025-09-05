import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { 
  Map as MapIcon, 
  Search, 
  Filter, 
  Layers, 
  ChevronDown,
  ChevronUp,
  BarChart3,
  Lightbulb,
  FileText,
  Droplets,
  Sprout,
  Users
} from 'lucide-react'
import { getMapLayers, getDSSRecommendations } from '@/api/fra'
import { useToast } from '@/hooks/useToast'

interface MapLayer {
  id: string
  name: string
  color: string
  visible: boolean
  icon: any
}

interface DSSRecommendation {
  type: string
  title: string
  description: string
  scheme: string
  priority: string
}

const mapLayers: MapLayer[] = [
  { id: 'villages', name: 'Village Boundaries', color: 'blue', visible: true, icon: MapIcon },
  { id: 'ifr', name: 'IFR Polygons', color: 'green', visible: true, icon: Sprout },
  { id: 'cr', name: 'CR Polygons', color: 'yellow', visible: false, icon: FileText },
  { id: 'cfr', name: 'CFR Polygons', color: 'orange', visible: false, icon: Users },
  { id: 'farmland', name: 'Farmland', color: 'light-green', visible: false, icon: Sprout },
  { id: 'forest', name: 'Forest Areas', color: 'dark-green', visible: false, icon: Sprout },
  { id: 'water', name: 'Water Bodies', color: 'blue', visible: false, icon: Droplets },
]

export function MapPage() {
  const [selectedLayers, setSelectedLayers] = useState<string[]>(['villages', 'ifr'])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedState, setSelectedState] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const [selectedVillage, setSelectedVillage] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [recommendations, setRecommendations] = useState<DSSRecommendation[]>([])
  const [selectedVillageData, setSelectedVillageData] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  useEffect(() => {
    console.log('MapPage component mounted')
    loadMapData()
  }, [])

  const loadMapData = async () => {
    try {
      setLoading(true)
      console.log('Loading map data...')
      const data = await getMapLayers()
      console.log('Map data loaded:', data)
    } catch (error) {
      console.error('Error loading map data:', error)
      toast({
        title: "Error",
        description: "Failed to load map data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleLayerToggle = (layerId: string) => {
    console.log('Toggling layer:', layerId)
    setSelectedLayers(prev => 
      prev.includes(layerId) 
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    )
  }

  const handleVillageClick = async (villageId: string) => {
    try {
      console.log('Village clicked:', villageId)
      setSelectedVillageData({
        name: 'Kondagaon',
        totalClaims: 15,
        approvedClaims: 12,
        pendingClaims: 3,
        assets: ['Farmland', 'Water Bodies', 'Forest Area']
      })
      
      const dssData = await getDSSRecommendations(villageId)
      setRecommendations((dssData as any).recommendations)
    } catch (error) {
      console.error('Error loading village data:', error)
      toast({
        title: "Error",
        description: "Failed to load village details",
        variant: "destructive",
      })
    }
  }

  const handleSearch = () => {
    console.log('Searching for:', searchQuery)
    toast({
      title: "Search",
      description: `Searching for "${searchQuery}"...`,
    })
  }

  const handleApplyFilters = () => {
    console.log('Applying filters:', { selectedState, selectedDistrict, selectedVillage })
    toast({
      title: "Filters Applied",
      description: "Map updated with selected filters",
    })
  }

  const handleClearFilters = () => {
    console.log('Clearing filters')
    setSelectedState('')
    setSelectedDistrict('')
    setSelectedVillage('')
    toast({
      title: "Filters Cleared",
      description: "All filters have been reset",
    })
  }

  const approvalRate = selectedVillageData ? 
    Math.round((selectedVillageData.approvedClaims / selectedVillageData.totalClaims) * 100) : 0

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-4">
      {/* Layer Controls Panel */}
      <Card className="w-80 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center">
            <Layers className="mr-2 h-5 w-5 text-blue-600" />
            Map Layers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mapLayers.map((layer) => (
            <div key={layer.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50">
              <Checkbox
                id={layer.id}
                checked={selectedLayers.includes(layer.id)}
                onCheckedChange={() => handleLayerToggle(layer.id)}
              />
              <div className={`w-4 h-4 rounded-full bg-${layer.color}-500`}></div>
              <Label htmlFor={layer.id} className="flex-1 cursor-pointer">
                {layer.name}
              </Label>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Main Map Area */}
      <div className="flex-1 relative">
        {/* Filter Controls */}
        <Card className="absolute top-4 left-4 right-4 z-10 bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search villages, areas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              
              <Select value={selectedState} onValueChange={setSelectedState}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="State" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                  <SelectItem value="odisha">Odisha</SelectItem>
                  <SelectItem value="jharkhand">Jharkhand</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="District" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bastar">Bastar</SelectItem>
                  <SelectItem value="dantewada">Dantewada</SelectItem>
                  <SelectItem value="kanker">Kanker</SelectItem>
                </SelectContent>
              </Select>

              <Button onClick={handleApplyFilters} className="bg-blue-600 hover:bg-blue-700">
                <Filter className="mr-2 h-4 w-4" />
                Apply
              </Button>
              
              <Button variant="outline" onClick={handleClearFilters}>
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Map Container */}
        <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <MapIcon className="h-24 w-24 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Interactive Map</h3>
            <p className="text-gray-500">
              Leaflet map integration will be implemented here
            </p>
            <Button 
              onClick={() => handleVillageClick('1')} 
              className="mt-4"
              variant="outline"
            >
              Simulate Village Click
            </Button>
          </div>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 space-y-4">
        {/* Village Details */}
        {selectedVillageData && (
          <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapIcon className="mr-2 h-5 w-5 text-blue-600" />
                {selectedVillageData.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {selectedVillageData.totalClaims}
                  </div>
                  <div className="text-sm text-gray-600">Total Claims</div>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {approvalRate}%
                  </div>
                  <div className="text-sm text-gray-600">Approved</div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Approval Progress</span>
                  <span>{selectedVillageData.approvedClaims}/{selectedVillageData.totalClaims}</span>
                </div>
                <Progress value={approvalRate} className="h-2" />
              </div>

              <div>
                <h4 className="font-medium mb-2">Mapped Assets</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedVillageData.assets.map((asset: string, index: number) => (
                    <Badge key={index} variant="secondary">
                      {asset}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button className="w-full" variant="outline">
                <FileText className="mr-2 h-4 w-4" />
                View Detailed Report
              </Button>
            </CardContent>
          </Card>
        )}

        {/* DSS Recommendations */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lightbulb className="mr-2 h-5 w-5 text-yellow-600" />
              DSS Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendations.length > 0 ? (
              recommendations.map((rec, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-sm">{rec.title}</h4>
                    <Badge 
                      variant={rec.priority === 'high' ? 'destructive' : 'secondary'}
                      className="text-xs"
                    >
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{rec.description}</p>
                  <Badge variant="outline" className="text-xs">
                    {rec.scheme}
                  </Badge>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Lightbulb className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                <p>Select a village to view recommendations</p>
              </div>
            )}
            
            {recommendations.length > 0 && (
              <Button className="w-full" variant="outline">
                Generate Full Report
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Area Statistics */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="mr-2 h-5 w-5 text-purple-600" />
              Area Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">IFR Claims</span>
                <span className="font-medium">420.3 ha</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">CFR Claims</span>
                <span className="font-medium">180.5 ha</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Total Forest Area</span>
                <span className="font-medium">1,250 ha</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}