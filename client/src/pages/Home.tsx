import { useState } from 'react';
import HeatmapView from '@/components/HeatmapView';
import FilterPanel, { TimeFilter, MetricFilter } from '@/components/FilterPanel';
import LegendCard from '@/components/LegendCard';
import SubmissionForm from '@/components/SubmissionForm';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Plus, Menu } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function Home() {
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('7d');
  const [metricFilter, setMetricFilter] = useState<MetricFilter>('download');
  const [showSubmission, setShowSubmission] = useState(false);

  // todo: remove mock functionality - replace with real API data
  const mockHeatmapData = [
    { lat: 26.4619, lng: -81.7724, intensity: 0.8 },
    { lat: 26.4621, lng: -81.7726, intensity: 0.6 },
    { lat: 26.4618, lng: -81.7722, intensity: 0.9 },
    { lat: 26.4620, lng: -81.7725, intensity: 0.7 },
    { lat: 26.4617, lng: -81.7723, intensity: 0.5 },
    { lat: 26.4622, lng: -81.7727, intensity: 0.4 },
  ];

  const handleSubmit = (data: any) => {
    console.log('Submitted data:', data);
    // todo: remove mock functionality - send to real API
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
          <HeatmapView
            data={mockHeatmapData}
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
          </div>
        </main>
      </div>
    </div>
  );
}
