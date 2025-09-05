import { useEffect, useState } from 'react';
import { MapContainer } from "@/components/map/MapContainer";
import { LayerControls } from "@/components/map/LayerControls";
import { MapFilters } from "@/components/map/MapFilters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/useToast";
import { getVillages, getFilterOptions, getRecommendations } from "@/api/fra";
import { 
  BarChart3, 
  Lightbulb, 
  RefreshCw, 
  TrendingUp,
  Droplets,
  Wheat,
  Shield
} from "lucide-react";

interface Village {
  id: string;
  name: string;
  state: string;
  district: string;
  coordinates: [number, number];
  ifrClaims: number;
  crClaims: number;
  cfrClaims: number;
  approvedClaims: number;
  pendingClaims: number;
  assets: {
    farmland: number;
    forest: number;
    waterBodies: number;
    homesteads: number;
  };
}

interface Recommendation {
  id: string;
  title: string;
  description: string;
  scheme: string;
  priority: string;
}

export function MapPage() {
  const { toast } = useToast();
  const [villages, setVillages] = useState<Village[]>([]);
  const [selectedVillage, setSelectedVillage] = useState<Village | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingRecommendations, setLoadingRecommendations] = useState(false);
  
  const [layers, setLayers] = useState({
    villages: true,
    ifr: true,
    cr: true,
    cfr: true,
    farmland: false,
    forest: false,
    waterBodies: false,
    homesteads: false,
    roads: false,
    schools: false,
    pipelines: false,
  });

  const [filters, setFilters] = useState({
    state: '',
    district: '',
    village: '',
    tribalGroup: '',
    search: '',
  });

  const [filterOptions, setFilterOptions] = useState({
    states: [],
    districts: [],
    tribalGroups: [],
  });

  useEffect(() => {
    const loadMapData = async () => {
      try {
        console.log('Loading map data...');
        const [villagesResponse, optionsResponse] = await Promise.all([
          getVillages(filters),
          getFilterOptions()
        ]);
        
        setVillages((villagesResponse as any).villages);
        setFilterOptions(optionsResponse as any);
        console.log('Map data loaded successfully');
      } catch (error) {
        console.error('Error loading map data:', error);
        toast({
          title: "Error",
          description: "Failed to load map data",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    loadMapData();
  }, [filters, toast]);

  const handleLayerToggle = (layer: string) => {
    console.log('Toggling layer:', layer);
    setLayers(prev => ({
      ...prev,
      [layer]: !prev[layer as keyof typeof prev]
    }));
  };

  const handleFilterChange = (key: string, value: string) => {
    console.log('Filter changed:', key, value);
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleClearFilters = () => {
    console.log('Clearing filters');
    setFilters({
      state: '',
      district: '',
      village: '',
      tribalGroup: '',
      search: '',
    });
  };

  const handleVillageSelect = async (village: Village) => {
    console.log('Village selected:', village.name);
    setSelectedVillage(village);
    setLoadingRecommendations(true);
    
    try {
      const response = await getRecommendations(village.id);
      setRecommendations((response as any).recommendations);
    } catch (error) {
      console.error('Error loading recommendations:', error);
      toast({
        title: "Error",
        description: "Failed to load recommendations",
        variant: "destructive",
      });
    } finally {
      setLoadingRecommendations(false);
    }
  };

  const handleGenerateRecommendations = async () => {
    if (!selectedVillage) return;
    
    console.log('Generating new recommendations for:', selectedVillage.name);
    setLoadingRecommendations(true);
    
    try {
      const response = await getRecommendations(selectedVillage.id);
      setRecommendations((response as any).recommendations);
      toast({
        title: "Success",
        description: "New recommendations generated",
      });
    } catch (error) {
      console.error('Error generating recommendations:', error);
      toast({
        title: "Error",
        description: "Failed to generate recommendations",
        variant: "destructive",
      });
    } finally {
      setLoadingRecommendations(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      'High': 'bg-red-100 text-red-800',
      'Medium': 'bg-yellow-100 text-yellow-800',
      'Low': 'bg-green-100 text-green-800'
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityIcon = (title: string) => {
    if (title.toLowerCase().includes('water')) return Droplets;
    if (title.toLowerCase().includes('agricultural')) return Wheat;
    return Shield;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Filters */}
      <MapFilters
        filters={filters}
        filterOptions={filterOptions}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {/* Main Content */}
      <div className="flex-1 flex gap-4">
        {/* Layer Controls */}
        <div className="flex-shrink-0">
          <LayerControls
            layers={layers}
            onLayerToggle={handleLayerToggle}
          />
        </div>

        {/* Map */}
        <div className="flex-1">
          <MapContainer
            villages={villages}
            selectedVillage={selectedVillage}
            onVillageSelect={handleVillageSelect}
            layers={layers}
          />
        </div>

        {/* Sidebar */}
        <div className="w-80 space-y-4">
          {/* Area Statistics */}
          {selectedVillage && (
            <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-blue-600" />
                  Area Statistics
                </CardTitle>
                <p className="text-sm text-gray-600">{selectedVillage.name}, {selectedVillage.district}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{selectedVillage.approvedClaims}</div>
                    <div className="text-xs text-green-700">Approved</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{selectedVillage.pendingClaims}</div>
                    <div className="text-xs text-orange-700">Pending</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Claims Breakdown</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>IFR Claims:</span>
                      <span className="font-medium">{selectedVillage.ifrClaims}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CR Claims:</span>
                      <span className="font-medium">{selectedVillage.crClaims}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>CFR Claims:</span>
                      <span className="font-medium">{selectedVillage.cfrClaims}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-medium text-gray-700">Asset Distribution (hectares)</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Farmland:</span>
                      <span className="font-medium">{selectedVillage.assets.farmland}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Forest:</span>
                      <span className="font-medium">{selectedVillage.assets.forest}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Water Bodies:</span>
                      <span className="font-medium">{selectedVillage.assets.waterBodies}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Homesteads:</span>
                      <span className="font-medium">{selectedVillage.assets.homesteads}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Decision Support System */}
          <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-600" />
                Decision Support
              </CardTitle>
              {selectedVillage && (
                <Button
                  onClick={handleGenerateRecommendations}
                  disabled={loadingRecommendations}
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {loadingRecommendations ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <TrendingUp className="h-4 w-4 mr-2" />
                  )}
                  Generate New
                </Button>
              )}
            </CardHeader>
            <CardContent>
              {!selectedVillage ? (
                <p className="text-sm text-gray-600 text-center py-8">
                  Select a village on the map to view recommendations
                </p>
              ) : recommendations.length === 0 && !loadingRecommendations ? (
                <p className="text-sm text-gray-600 text-center py-8">
                  No recommendations available
                </p>
              ) : (
                <div className="space-y-4">
                  {loadingRecommendations ? (
                    <div className="flex items-center justify-center py-8">
                      <RefreshCw className="h-6 w-6 animate-spin text-blue-600" />
                    </div>
                  ) : (
                    recommendations.map((rec) => {
                      const Icon = getPriorityIcon(rec.title);
                      return (
                        <div
                          key={rec.id}
                          className="p-4 bg-white/50 rounded-lg border border-white/30 space-y-2"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
                              <h4 className="font-medium text-gray-900 text-sm">{rec.title}</h4>
                            </div>
                            <Badge className={getPriorityColor(rec.priority)}>
                              {rec.priority}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 leading-relaxed">
                            {rec.description}
                          </p>
                          <div className="text-xs text-blue-600 font-medium">
                            Scheme: {rec.scheme}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}