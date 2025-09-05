import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Layers, MapPin, Trees, Droplets, Home, Road, School, Zap } from "lucide-react";

interface LayerControlsProps {
  layers: {
    villages: boolean;
    ifr: boolean;
    cr: boolean;
    cfr: boolean;
    farmland: boolean;
    forest: boolean;
    waterBodies: boolean;
    homesteads: boolean;
    roads: boolean;
    schools: boolean;
    pipelines: boolean;
  };
  onLayerToggle: (layer: string) => void;
}

export function LayerControls({ layers, onLayerToggle }: LayerControlsProps) {
  const layerGroups = [
    {
      title: "Boundaries",
      layers: [
        { key: 'villages', label: 'Village Boundaries', icon: MapPin, color: 'text-blue-600' }
      ]
    },
    {
      title: "FRA Claims",
      layers: [
        { key: 'ifr', label: 'IFR Polygons', icon: Trees, color: 'text-green-600' },
        { key: 'cr', label: 'CR Polygons', icon: Trees, color: 'text-yellow-600' },
        { key: 'cfr', label: 'CFR Polygons', icon: Trees, color: 'text-orange-600' }
      ]
    },
    {
      title: "Asset Maps",
      layers: [
        { key: 'farmland', label: 'Farmland', icon: Trees, color: 'text-lime-600' },
        { key: 'forest', label: 'Forest Areas', icon: Trees, color: 'text-green-700' },
        { key: 'waterBodies', label: 'Water Bodies/Ponds', icon: Droplets, color: 'text-blue-500' },
        { key: 'homesteads', label: 'Homesteads', icon: Home, color: 'text-purple-600' }
      ]
    },
    {
      title: "Infrastructure",
      layers: [
        { key: 'roads', label: 'Roads', icon: Road, color: 'text-gray-600' },
        { key: 'schools', label: 'Schools', icon: School, color: 'text-indigo-600' },
        { key: 'pipelines', label: 'Water Pipelines', icon: Zap, color: 'text-blue-400' }
      ]
    }
  ];

  return (
    <Card className="w-80 bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Layers className="h-5 w-5 text-blue-600" />
          Map Layers
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {layerGroups.map((group) => (
          <div key={group.title} className="space-y-2">
            <h4 className="text-sm font-medium text-gray-700 border-b border-gray-200 pb-1">
              {group.title}
            </h4>
            <div className="space-y-2">
              {group.layers.map((layer) => {
                const Icon = layer.icon;
                return (
                  <div key={layer.key} className="flex items-center space-x-3">
                    <Checkbox
                      id={layer.key}
                      checked={layers[layer.key as keyof typeof layers]}
                      onCheckedChange={() => onLayerToggle(layer.key)}
                      className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                    />
                    <div className="flex items-center space-x-2 flex-1">
                      <Icon className={`h-4 w-4 ${layer.color}`} />
                      <label
                        htmlFor={layer.key}
                        className="text-sm text-gray-700 cursor-pointer hover:text-gray-900"
                      >
                        {layer.label}
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}