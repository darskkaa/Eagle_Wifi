import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import HeatmapView from '@/components/HeatmapView';
import FilterPanel, { TimeFilter, MetricFilter } from '@/components/FilterPanel';
import LegendCard from '@/components/LegendCard';
import SubmissionForm from '@/components/SubmissionForm';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Plus, Menu, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type AggregatedWifiData = {
  latitude: number;
  longitude: number;
  avgRating: number;
  avgDownloadMbps: number;
  avgUploadMbps: number;
  avgPingMs: number;
  count: number;
};

export default function Home() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('7d');
  const [metricFilter, setMetricFilter] = useState<MetricFilter>('download');
  const [showSubmission, setShowSubmission] = useState(false);

  const { data: apiData, isLoading, error } = useQuery<AggregatedWifiData[]>({
    queryKey: ['/api/data', timeFilter],
    queryFn: async () => {
      const response = await fetch(`/api/data?timeFilter=${timeFilter}`);
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      return response.json();
    },
  });

  const heatmapData = apiData?.map(point => {
    let intensity: number;
    if (metricFilter === 'rating') {
      intensity = (point.avgRating - 1) / 4;
    } else {
      intensity = Math.min(point.avgDownloadMbps / 100, 1);
    }
    return {
      lat: point.latitude,
      lng: point.longitude,
      intensity: Math.max(0, Math.min(1, intensity)),
    };
  }) || [];

  const handleSubmit = () => {
    setShowSubmission(false);
  };

  return (
    <div className="flex h-screen w-full flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4 gap-4">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold md:text-2xl" data-testid="text-title">
              Eduroam Signal Mapper
            </h1>
            <span className="hidden md:inline text-sm text-muted-foreground">
              Holmes Hall, FGCU
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Mobile Filter Menu */}
            <Sheet>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="outline" size="icon" data-testid="button-menu">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>Filter heatmap data by time range and metric</SheetDescription>
                <ScrollArea className="h-full py-6">
                  <div className="space-y-4">
                    <FilterPanel
                      timeFilter={timeFilter}
                      onTimeFilterChange={setTimeFilter}
                      metricFilter={metricFilter}
                      onMetricFilterChange={setMetricFilter}
                    />
                    <LegendCard />
                  </div>
                </ScrollArea>
              </SheetContent>
            </Sheet>

            {/* Submit Data Button */}
            <Sheet open={showSubmission} onOpenChange={setShowSubmission}>
              <SheetTrigger asChild>
                <Button className="gap-2" data-testid="button-submit-data">
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Submit Data</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:max-w-md">
                <SheetTitle>Submit Wi-Fi Data</SheetTitle>
                <SheetDescription>Help improve campus connectivity by sharing your signal quality</SheetDescription>
                <ScrollArea className="h-full py-6">
                  <SubmissionForm onSubmit={handleSubmit} />
                </ScrollArea>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="hidden md:block w-80 border-r bg-muted/30">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-4">
              <FilterPanel
                timeFilter={timeFilter}
                onTimeFilterChange={setTimeFilter}
                metricFilter={metricFilter}
                onMetricFilterChange={setMetricFilter}
              />
              <LegendCard />
            </div>
          </ScrollArea>
        </aside>

        {/* Map */}
        <main className="flex-1 relative">
          {isLoading ? (
            <div className="flex items-center justify-center h-full" data-testid="loading-spinner">
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
                <p className="text-sm text-muted-foreground">Loading heatmap data...</p>
              </div>
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-full" data-testid="error-message">
              <div className="text-center max-w-md px-4">
                <p className="text-lg font-semibold text-destructive mb-2">Error loading data</p>
                <p className="text-sm text-muted-foreground">{error instanceof Error ? error.message : 'An unexpected error occurred'}</p>
              </div>
            </div>
          ) : (
            <>
              <HeatmapView
                data={heatmapData}
                center={[26.4619, -81.7724]}
                zoom={18}
              />
              
              {/* Info Badge */}
              <div className="absolute top-4 left-4 bg-card/95 backdrop-blur px-3 py-2 rounded-lg shadow-lg border">
                <p className="text-xs text-muted-foreground">
                  Viewing: <span className="font-medium text-foreground">{metricFilter === 'download' ? 'Download Speed' : 'User Rating'}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Period: <span className="font-medium text-foreground">
                    {timeFilter === '24h' ? 'Last 24 hours' : timeFilter === '7d' ? 'Last 7 days' : 'All time'}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Data points: <span className="font-medium text-foreground">{apiData?.length || 0}</span>
                </p>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
