import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/useToast"
import { getMapLayers, getDSSRecommendations } from "@/api/fra"
import {
  Map,
  Layers,
  Filter,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  MapPin,
  TreePine,
  Home,
  Droplets,
  ExternalLink,
  Lightbulb,
  TrendingUp,
  Users,
  FileText,
  Maximize,
  Minimize
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Village {
  _id: string
  name: string
  state: string
  district: string
  coordinates: [number, number]
  totalClaims: number
  approvedClaims: number
}

interface MapData {
  villages: Village[]
  ifrPolygons: any[]
  crPolygons: any[]
  cfrPolygons: any[]
  assets: any[]
}

interface Recommendation {
  scheme: string
  description: string
  eligibility: string
  confidence: number
  learnMoreUrl: string
}

export function FRAAtlasMap() {
  const [mapData, setMapData] = useState<MapData | null>(null)
  const [selectedVillage, setSelectedVillage] = useState<Village | null>(null)
  const [recommendations, setRecommendations] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingRecommendations, setLoadingRecommendations] = useState(false)
  const [leftPanelCollapsed, setLeftPanelCollapsed] = useState(false)
  const [rightPanelCollapsed, setRightPanelCollapsed] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [filters, setFilters] = useState({
    state: '',
    district: '',
    village: '',
    tribalGroup: ''
  })
  const [layerVisibility, setLayerVisibility] = useState({
    villages: true,
    ifr: true,
    cr: true,
    cfr: true,
    assets: true,
    infrastructure: false
  })
  const [layerOpacity, setLayerOpacity] = useState({
    villages: 80,
    ifr: 70,
    cr: 70,
    cfr: 70,
    assets: 90
  })
  const { toast } = useToast()

  useEffect(() => {
    const fetchMapData = async () => {
      try {
        console.log('Fetching map data...')
        const response = await getMapLayers(filters)
        setMapData(response as MapData)
        console.log('Map data loaded successfully')
      } catch (error) {
        console.error('Error fetching map data:', error)
        toast({
          title: "Error",
          description: "Failed to load map data",
          variant: "destructive"
        })
      } finally {
        setLoading(false)
      }
    }

    fetchMapData()
  }, [filters, toast])

  const handleVillageSelect = async (village: Village) => {
    setSelectedVillage(village)
    setLoadingRecommendations(true)
    setRightPanelCollapsed(false)

    try {
      console.log('Fetching DSS recommendations for village:', village.name)
      const response = await getDSSRecommendations(village._id, village)
      setRecommendations((response as any).recommendations)
      console.log('DSS recommendations loaded successfully')
    } catch (error) {
      console.error('Error fetching recommendations:', error)
      toast({
        title: "Error",
        description: "Failed to load DSS recommendations",
        variant: "destructive"
      })
    } finally {
      setLoadingRecommendations(false)
    }
  }

  const refreshRecommendations = async () => {
    if (!selectedVillage) return

    setLoadingRecommendations(true)
    try {
      console.log('Refreshing DSS recommendations...')
      const response = await getDSSRecommendations(selectedVillage._id, selectedVillage)
      setRecommendations((response as any).recommendations)
      toast({
        title: "Success",
        description: "Recommendations refreshed successfully"
      })
    } catch (error) {
      console.error('Error refreshing recommendations:', error)
      toast({
        title: "Error",
        description: "Failed to refresh recommendations",
        variant: "destructive"
      })
    } finally {
      setLoadingRecommendations(false)
    }
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
    toast({
      title: isFullscreen ? "Exited Fullscreen" : "Entered Fullscreen",
      description: isFullscreen ? "Map returned to normal view" : "Map expanded to fullscreen"
    })
  }

  const getAssetIcon = (type: string) => {
    switch (type) {
      case 'farmland': return <Home className="h-4 w-4 text-green-600" />
      case 'forest': return <TreePine className="h-4 w-4 text-emerald-600" />
      case 'pond': return <Droplets className="h-4 w-4 text-blue-600" />
      default: return <MapPin className="h-4 w-4 text-gray-600" />
    }
  }

  if (loading) {
    return (
      <div className="h-[calc(100vh-2rem)] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="text-muted-foreground">Loading FRA Atlas Map...</p>
        </div>
      </div>
    )
  }

  return (
    <TooltipProvider>
      <div className={cn(
        "flex relative transition-all duration-500",
        isFullscreen ? "fixed inset-0 z-50 bg-background" : "h-[calc(100vh-2rem)]"
      )}>
        {/* Left Panel - Layer Controls */}
        <div className={cn(
          "bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 transition-all duration-300 flex flex-col shadow-lg",
          leftPanelCollapsed ? "w-12" : "w-80"
        )}>
          <div className="flex items-center justify-between p-4 border-b border-slate-200/50 dark:border-slate-700/50">
            {!leftPanelCollapsed && (
              <h2 className="font-semibold flex items-center">
                <Layers className="h-5 w-5 mr-2 text-emerald-600" />
                Map Controls
              </h2>
            )}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setLeftPanelCollapsed(!leftPanelCollapsed)}
                  className="h-8 w-8 hover:bg-emerald-100 hover:text-emerald-600 transition-colors"
                  aria-label={leftPanelCollapsed ? "Expand controls panel" : "Collapse controls panel"}
                >
                  {leftPanelCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{leftPanelCollapsed ? "Expand controls" : "Collapse controls"}</p>
              </TooltipContent>
            </Tooltip>
          </div>

          {!leftPanelCollapsed && (
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Filters */}
              <div className="space-y-4">
                <h3 className="font-medium flex items-center text-sm">
                  <Filter className="h-4 w-4 mr-2 text-blue-600" />
                  Filters
                </h3>

                <div className="space-y-3">
                  <Select value={filters.state} onValueChange={(value) => setFilters({...filters, state: value})}>
                    <SelectTrigger className="h-9 hover:border-emerald-300 transition-colors">
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="madhya-pradesh">Madhya Pradesh</SelectItem>
                      <SelectItem value="chhattisgarh">Chhattisgarh</SelectItem>
                      <SelectItem value="odisha">Odisha</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={filters.district} onValueChange={(value) => setFilters({...filters, district: value})}>
                    <SelectTrigger className="h-9 hover:border-emerald-300 transition-colors">
                      <SelectValue placeholder="Select District" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="khargone">Khargone</SelectItem>
                      <SelectItem value="dhar">Dhar</SelectItem>
                      <SelectItem value="jhabua">Jhabua</SelectItem>
                    </SelectContent>
                  </Select>

                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search village..."
                      className="pl-9 h-9 hover:border-emerald-300 focus:border-emerald-500 transition-colors"
                      value={filters.village}
                      onChange={(e) => setFilters({...filters, village: e.target.value})}
                    />
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full hover:bg-red-50 hover:text-red-600 hover:border-red-300 transition-colors"
                    onClick={() => setFilters({state: '', district: '', village: '', tribalGroup: ''})}
                  >
                    Clear All Filters
                  </Button>
                </div>
              </div>

              {/* Layer Controls */}
              <div className="space-y-4">
                <h3 className="font-medium flex items-center text-sm">
                  <Layers className="h-4 w-4 mr-2 text-purple-600" />
                  Layer Visibility
                </h3>

                <div className="space-y-3">
                  {Object.entries(layerVisibility).map(([layer, visible]) => (
                    <div key={layer} className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          checked={visible}
                          onCheckedChange={(checked) =>
                            setLayerVisibility({...layerVisibility, [layer]: !!checked})
                          }
                          className="data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
                        />
                        <label className="text-sm font-medium capitalize cursor-pointer">{layer.replace(/([A-Z])/g, ' $1')}</label>
                      </div>
                      {visible && layerOpacity[layer as keyof typeof layerOpacity] !== undefined && (
                        <div className="ml-6 space-y-1">
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <span>Opacity</span>
                            <span>{layerOpacity[layer as keyof typeof layerOpacity]}%</span>
                          </div>
                          <Slider
                            value={[layerOpacity[layer as keyof typeof layerOpacity]]}
                            onValueChange={([value]) =>
                              setLayerOpacity({...layerOpacity, [layer]: value})
                            }
                            max={100}
                            step={10}
                            className="w-full"
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="space-y-4">
                <h3 className="font-medium flex items-center text-sm">
                  <Map className="h-4 w-4 mr-2 text-orange-600" />
                  Legend
                </h3>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="w-4 h-4 bg-green-500 rounded shadow-sm"></div>
                    <span>IFR Polygons</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="w-4 h-4 bg-blue-500 rounded shadow-sm"></div>
                    <span>CR Polygons</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="w-4 h-4 bg-orange-500 rounded shadow-sm"></div>
                    <span>CFR Polygons</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <Home className="h-4 w-4 text-green-600" />
                    <span>Farmland</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <TreePine className="h-4 w-4 text-emerald-600" />
                    <span>Forest</span>
                  </div>
                  <div className="flex items-center space-x-2 p-2 rounded hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <Droplets className="h-4 w-4 text-blue-600" />
                    <span>Water Bodies</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Map Area */}
        <div className="flex-1 relative bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-slate-800 dark:to-slate-700">
          {/* Mock Map Interface */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 p-8 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-200/50 dark:border-slate-700/50 shadow-2xl max-w-4xl mx-4">
              <Map className="h-16 w-16 mx-auto text-emerald-600" />
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">Interactive FRA Atlas Map</h3>
                <p className="text-muted-foreground max-w-md">
                  This would be the interactive Leaflet.js map showing villages, FRA polygons, and assets.
                  Click on villages below to simulate map interactions.
                </p>
              </div>

              {/* Mock Village Markers */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {mapData?.villages.map((village) => (
                  <Button
                    key={village._id}
                    variant="outline"
                    className="p-4 h-auto flex flex-col items-start space-y-2 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:border-emerald-300 transition-all duration-200 hover:shadow-md transform hover:scale-105"
                    onClick={() => handleVillageSelect(village)}
                  >
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-emerald-600" />
                      <span className="font-medium">{village.name}</span>
                    </div>
                    <div className="text-xs text-muted-foreground text-left">
                      <p>{village.district}, {village.state}</p>
                      <p>{village.approvedClaims}/{village.totalClaims} claims approved</p>
                    </div>
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute top-4 right-4 space-y-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg transition-all duration-200 hover:shadow-xl"
                  onClick={toggleFullscreen}
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                >
                  {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}</p>
              </TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="bg-white/90 backdrop-blur-sm hover:bg-white shadow-lg transition-all duration-200 hover:shadow-xl"
                  aria-label="Search on map"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Search on map</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        {/* Right Panel - Village Info & DSS */}
        <div className={cn(
          "bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border-l border-slate-200/50 dark:border-slate-700/50 transition-all duration-300 flex flex-col shadow-lg",
          rightPanelCollapsed ? "w-12" : "w-96"
        )}>
          <div className="flex items-center justify-between p-4 border-b border-slate-200/50 dark:border-slate-700/50">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setRightPanelCollapsed(!rightPanelCollapsed)}
                  className="h-8 w-8 hover:bg-yellow-100 hover:text-yellow-600 transition-colors"
                  aria-label={rightPanelCollapsed ? "Expand village details" : "Collapse village details"}
                >
                  {rightPanelCollapsed ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{rightPanelCollapsed ? "Expand details" : "Collapse details"}</p>
              </TooltipContent>
            </Tooltip>
            {!rightPanelCollapsed && (
              <h2 className="font-semibold flex items-center">
                <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
                Village Info & DSS
              </h2>
            )}
          </div>

          {!rightPanelCollapsed && (
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {selectedVillage ? (
                <>
                  {/* Village Stats */}
                  <Card className="bg-gradient-to-br from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg flex items-center">
                        <MapPin className="h-5 w-5 mr-2 text-emerald-600" />
                        {selectedVillage.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">
                        {selectedVillage.district}, {selectedVillage.state}
                      </p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-3 bg-white/70 dark:bg-slate-800/70 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-2xl font-bold text-emerald-600">
                            {selectedVillage.totalClaims}
                          </div>
                          <div className="text-xs text-muted-foreground">Total Claims</div>
                        </div>
                        <div className="text-center p-3 bg-white/70 dark:bg-slate-800/70 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                          <div className="text-2xl font-bold text-blue-600">
                            {Math.round((selectedVillage.approvedClaims / selectedVillage.totalClaims) * 100)}%
                          </div>
                          <div className="text-xs text-muted-foreground">Approval Rate</div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Approved Claims</span>
                          <span className="font-medium">{selectedVillage.approvedClaims}</span>
                        </div>
                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-emerald-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${(selectedVillage.approvedClaims / selectedVillage.totalClaims) * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Mock Assets */}
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium">Mapped Assets</h4>
                        <div className="space-y-1">
                          {mapData?.assets
                            .filter(asset => asset.villageId === selectedVillage._id)
                            .map((asset) => (
                              <div key={asset._id} className="flex items-center justify-between text-sm p-2 rounded hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors">
                                <div className="flex items-center space-x-2">
                                  {getAssetIcon(asset.type)}
                                  <span className="capitalize">{asset.type}</span>
                                </div>
                                <span className="text-muted-foreground">{asset.area} ha</span>
                              </div>
                            ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* DSS Recommendations */}
                  <Card className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 shadow-lg hover:shadow-xl transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg flex items-center">
                          <Lightbulb className="h-5 w-5 mr-2 text-yellow-600" />
                          DSS Recommendations
                        </CardTitle>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={refreshRecommendations}
                              disabled={loadingRecommendations}
                              className="h-8 w-8 hover:bg-yellow-100 hover:text-yellow-600 transition-colors"
                              aria-label="Refresh recommendations"
                            >
                              <RefreshCw className={cn("h-4 w-4", loadingRecommendations && "animate-spin")} />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>Refresh recommendations</p>
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {loadingRecommendations ? (
                        <div className="space-y-3">
                          {[...Array(3)].map((_, i) => (
                            <div key={i} className="animate-pulse space-y-2 p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg">
                              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                              <div className="h-3 bg-gray-200 rounded w-full"></div>
                              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        recommendations.map((rec, index) => (
                          <div key={index} className="p-3 bg-white/70 dark:bg-slate-800/70 rounded-lg space-y-2 shadow-sm hover:shadow-md transition-all duration-200 hover:bg-white/90 dark:hover:bg-slate-700/70">
                            <div className="flex items-start justify-between">
                              <h4 className="font-medium text-sm">{rec.scheme}</h4>
                              <Badge variant="secondary" className="text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300">
                                {Math.round(rec.confidence * 100)}% match
                              </Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{rec.description}</p>
                            <p className="text-xs text-emerald-700 dark:text-emerald-300">{rec.eligibility}</p>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full h-8 text-xs hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-colors"
                              onClick={() => window.open(rec.learnMoreUrl, '_blank')}
                            >
                              <ExternalLink className="h-3 w-3 mr-1" />
                              Learn More
                            </Button>
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                </>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <MapPin className="h-12 w-12 mx-auto text-muted-foreground opacity-50" />
                  <div className="space-y-2">
                    <h3 className="font-medium">Select a Village</h3>
                    <p className="text-sm text-muted-foreground">
                      Click on a village marker on the map to view detailed information and DSS recommendations
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  )
}