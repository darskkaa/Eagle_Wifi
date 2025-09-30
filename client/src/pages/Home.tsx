import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import HeatmapView from '@/components/HeatmapView';
import FilterPanel, { TimeFilter, MetricFilter } from '@/components/FilterPanel';
import LegendCard from '@/components/LegendCard';
import SubmissionForm from '@/components/SubmissionForm';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Plus, Menu, Loader2, Filter } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import campusData from '@/lib/fgcu-campus-data.json';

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
  const [showFilters, setShowFilters] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number; accuracy: number } | null>(null);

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
    console.log('handleSubmit called, closing sheet');
    setShowSubmission(false);
  };

  const handleSheetOpenChange = (open: boolean) => {
    console.log('Sheet open change:', open);
    setShowSubmission(open);
  };

  const handleLocationUpdate = (location: { lat: number; lng: number; accuracy: number }) => {
    setUserLocation(location);
  };

  return (
    <div className="flex h-screen w-full flex-col">
      {/* Mobile Header - Always visible */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold">FGCU WiFi Mapper</h1>
          </div>
          
          {/* Mobile Controls */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
            >
              <Filter className="w-4 h-4" />
            </Button>
            
            <Button
              onClick={() => setShowSubmission(!showSubmission)}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Submit</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Full-screen Map */}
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
              userLocation={userLocation || undefined}
              onLocationUpdate={handleLocationUpdate}
              campusData={campusData}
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

      {/* Desktop Sidebar - Hidden on mobile */}
      <aside className="hidden md:block absolute top-14 left-0 w-80 h-[calc(100vh-3.5rem)] border-r bg-muted/30 z-40">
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

      {/* Mobile Bottom Sheets */}
      <Sheet open={showFilters} onOpenChange={setShowFilters}>
        <SheetContent side="bottom" className="h-[70vh]">
          <SheetTitle>Filters & Campus Info</SheetTitle>
          <SheetDescription>Filter heatmap data by time range, metric, and campus location</SheetDescription>
          <ScrollArea className="h-full py-4">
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

      <Sheet open={showSubmission} onOpenChange={setShowSubmission}>
        <SheetContent side="bottom" className="h-[80vh]">
          <SheetTitle>Submit WiFi Data</SheetTitle>
          <SheetDescription>Help improve campus connectivity by sharing your signal quality</SheetDescription>
          <ScrollArea className="h-full py-4">
            <SubmissionForm 
              onSubmit={() => setShowSubmission(false)} 
              onLocationUpdate={(location) => handleLocationUpdate(location)}
            />
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </div>
  );
}
