import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Filter } from 'lucide-react';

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
  return (
    <Card data-testid="card-filters">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Filter className="w-4 h-4" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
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
      </CardContent>
    </Card>
  );
}
