import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Filter, Building, MapPin } from 'lucide-react';
import { useCampusData } from '@/hooks/use-campus-data';

export type TimeFilter = '24h' | '7d' | 'all';
export type MetricFilter = 'download' | 'rating';

interface FilterPanelProps {
  timeFilter: TimeFilter;
  onTimeFilterChange: (filter: TimeFilter) => void;
  metricFilter: MetricFilter;
  onMetricFilterChange: (filter: MetricFilter) => void;
}

export default function FilterPanel({
  timeFilter,
  onTimeFilterChange,
  metricFilter,
  onMetricFilterChange,
}: FilterPanelProps) {
  const { 
    buildings, 
    selectedBuilding, 
    selectedFloor, 
    selectedRoomType,
    setSelectedBuilding, 
    setSelectedFloor, 
    setSelectedRoomType,
    resetFilters
  } = useCampusData();

  return (
    <Card data-testid="card-filters">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Filter className="w-4 h-4" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Time Range Filter */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Time Range</p>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={timeFilter === '24h' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTimeFilterChange('24h')}
              data-testid="button-filter-24h"
            >
              24h
            </Button>
            <Button
              variant={timeFilter === '7d' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTimeFilterChange('7d')}
              data-testid="button-filter-7d"
            >
              7 days
            </Button>
            <Button
              variant={timeFilter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onTimeFilterChange('all')}
              data-testid="button-filter-all"
            >
              All
            </Button>
          </div>
        </div>

        <Separator />

        {/* Display Metric Filter */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Display Metric</p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={metricFilter === 'download' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onMetricFilterChange('download')}
              data-testid="button-metric-download"
            >
              Speed
            </Button>
            <Button
              variant={metricFilter === 'rating' ? 'default' : 'outline'}
              size="sm"
              onClick={() => onMetricFilterChange('rating')}
              data-testid="button-metric-rating"
            >
              Rating
            </Button>
          </div>
        </div>

        <Separator />

        {/* Campus Location Filters */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium flex items-center gap-2">
              <Building className="w-4 h-4" />
              Campus Location
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              className="text-xs"
            >
              Clear
            </Button>
          </div>

          {/* Building Filter */}
          <div className="space-y-2">
            <Label className="text-xs">Building</Label>
            <Select value={selectedBuilding || 'all'} onValueChange={(value) => setSelectedBuilding(value === 'all' ? null : value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select building" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Buildings</SelectItem>
                {buildings.map(building => (
                  <SelectItem key={building.id} value={building.id}>
                    {building.name} ({building.abbreviation})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Floor Filter */}
          {selectedBuilding && (
            <div className="space-y-2">
              <Label className="text-xs">Floor</Label>
              <Select value={selectedFloor?.toString() || 'all'} onValueChange={(value) => setSelectedFloor(value === 'all' ? null : parseInt(value))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select floor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Floors</SelectItem>
                  {buildings
                    .find(b => b.id === selectedBuilding)
                    ?.floors.map(floor => (
                      <SelectItem key={floor.floor} value={floor.floor.toString()}>
                        Floor {floor.floor}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Room Type Filter */}
          <div className="space-y-2">
            <Label className="text-xs">Room Type</Label>
            <div className="flex flex-wrap gap-1">
              {['classroom', 'lab', 'study', 'office'].map(type => (
                <Button
                  key={type}
                  variant={selectedRoomType === type ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedRoomType(selectedRoomType === type ? null : type)}
                  className="text-xs capitalize"
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
