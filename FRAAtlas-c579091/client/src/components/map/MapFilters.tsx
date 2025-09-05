import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, X } from "lucide-react";

interface MapFiltersProps {
  filters: {
    state: string;
    district: string;
    village: string;
    tribalGroup: string;
    search: string;
  };
  filterOptions: {
    states: string[];
    districts: string[];
    tribalGroups: string[];
  };
  onFilterChange: (key: string, value: string) => void;
  onClearFilters: () => void;
}

export function MapFilters({ filters, filterOptions, onFilterChange, onClearFilters }: MapFiltersProps) {
  return (
    <Card className="bg-white/90 backdrop-blur-sm border-white/20 shadow-lg">
      <CardContent className="p-4">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2 min-w-[200px]">
            <Search className="h-4 w-4 text-gray-500" />
            <Input
              placeholder="Search villages..."
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
              className="bg-white/80 border-white/30"
            />
          </div>
          
          <Select value={filters.state} onValueChange={(value) => onFilterChange('state', value)}>
            <SelectTrigger className="w-[150px] bg-white/80 border-white/30">
              <SelectValue placeholder="State" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="">All States</SelectItem>
              {filterOptions.states.map((state) => (
                <SelectItem key={state} value={state}>{state}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filters.district} onValueChange={(value) => onFilterChange('district', value)}>
            <SelectTrigger className="w-[150px] bg-white/80 border-white/30">
              <SelectValue placeholder="District" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="">All Districts</SelectItem>
              {filterOptions.districts.map((district) => (
                <SelectItem key={district} value={district}>{district}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select value={filters.tribalGroup} onValueChange={(value) => onFilterChange('tribalGroup', value)}>
            <SelectTrigger className="w-[150px] bg-white/80 border-white/30">
              <SelectValue placeholder="Tribal Group" />
            </SelectTrigger>
            <SelectContent className="bg-white">
              <SelectItem value="">All Groups</SelectItem>
              {filterOptions.tribalGroups.map((group) => (
                <SelectItem key={group} value={group}>{group}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button
            variant="outline"
            onClick={onClearFilters}
            className="bg-white/80 border-white/30 hover:bg-white/90"
          >
            <X className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}