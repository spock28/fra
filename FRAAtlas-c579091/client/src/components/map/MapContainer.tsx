import { useEffect, useRef, useState } from 'react';
import { MapContainer as LeafletMapContainer, TileLayer, Marker, Popup, Polygon } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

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

interface MapContainerProps {
  villages: Village[];
  selectedVillage: Village | null;
  onVillageSelect: (village: Village) => void;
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
}

export function MapContainer({ villages, selectedVillage, onVillageSelect, layers }: MapContainerProps) {
  const [center] = useState<LatLngExpression>([19.0760, 81.2760]);
  const [zoom] = useState(8);

  const generatePolygonCoords = (center: [number, number], offset = 0.01) => {
    const [lat, lng] = center;
    return [
      [lat - offset, lng - offset],
      [lat - offset, lng + offset],
      [lat + offset, lng + offset],
      [lat + offset, lng - offset],
    ] as LatLngExpression[];
  };

  const getPolygonColor = (type: string) => {
    const colors = {
      ifr: '#22c55e',
      cr: '#eab308',
      cfr: '#f97316',
      farmland: '#84cc16',
      forest: '#16a34a',
      waterBodies: '#3b82f6',
      homesteads: '#a855f7'
    };
    return colors[type as keyof typeof colors] || '#6b7280';
  };

  return (
    <div className="h-full w-full rounded-lg overflow-hidden shadow-lg">
      <LeafletMapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {villages.map((village) => (
          <div key={village.id}>
            {layers.villages && (
              <Marker
                position={village.coordinates}
                eventHandlers={{
                  click: () => onVillageSelect(village),
                }}
              >
                <Popup>
                  <div className="p-2 min-w-[200px]">
                    <h3 className="font-semibold text-lg mb-2">{village.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{village.district}, {village.state}</p>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm">IFR Claims:</span>
                        <span className="text-sm font-medium">{village.ifrClaims}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">CR Claims:</span>
                        <span className="text-sm font-medium">{village.crClaims}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm">CFR Claims:</span>
                        <span className="text-sm font-medium">{village.cfrClaims}</span>
                      </div>
                      
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between">
                          <span className="text-sm text-green-600">Approved:</span>
                          <span className="text-sm font-medium text-green-600">{village.approvedClaims}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-orange-600">Pending:</span>
                          <span className="text-sm font-medium text-orange-600">{village.pendingClaims}</span>
                        </div>
                      </div>
                      
                      <div className="border-t pt-2 mt-2">
                        <h4 className="text-sm font-medium mb-1">Assets (hectares):</h4>
                        <div className="text-xs space-y-1">
                          <div className="flex justify-between">
                            <span>Farmland:</span>
                            <span>{village.assets.farmland}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Forest:</span>
                            <span>{village.assets.forest}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Water Bodies:</span>
                            <span>{village.assets.waterBodies}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Homesteads:</span>
                            <span>{village.assets.homesteads}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            )}
            
            {layers.ifr && (
              <Polygon
                positions={generatePolygonCoords(village.coordinates, 0.005)}
                pathOptions={{ color: getPolygonColor('ifr'), fillOpacity: 0.3 }}
              />
            )}
            
            {layers.cr && (
              <Polygon
                positions={generatePolygonCoords(village.coordinates, 0.008)}
                pathOptions={{ color: getPolygonColor('cr'), fillOpacity: 0.3 }}
              />
            )}
            
            {layers.cfr && (
              <Polygon
                positions={generatePolygonCoords(village.coordinates, 0.012)}
                pathOptions={{ color: getPolygonColor('cfr'), fillOpacity: 0.3 }}
              />
            )}
          </div>
        ))}
      </LeafletMapContainer>
    </div>
  );
}