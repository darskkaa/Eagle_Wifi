import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Info } from 'lucide-react';

export default function LegendCard() {
  const gradientStops = [
    { label: 'Excellent', color: 'bg-signal-excellent', range: '80+ Mbps' },
    { label: 'Good', color: 'bg-signal-good', range: '50-80 Mbps' },
    { label: 'Fair', color: 'bg-signal-fair', range: '25-50 Mbps' },
    { label: 'Weak', color: 'bg-signal-weak', range: '10-25 Mbps' },
    { label: 'Poor', color: 'bg-signal-poor', range: '<10 Mbps' },
  ];

  return (
    <Card data-testid="card-legend">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Info className="w-4 h-4" />
          Signal Legend
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {gradientStops.map((stop) => (
          <div
            key={stop.label}
            className="flex items-center gap-3"
            data-testid={`legend-${stop.label.toLowerCase()}`}
          >
            <div className={`w-4 h-4 rounded ${stop.color}`} />
            <div className="flex-1">
              <p className="text-sm font-medium">{stop.label}</p>
              <p className="text-xs text-muted-foreground">{stop.range}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
