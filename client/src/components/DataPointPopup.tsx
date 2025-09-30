import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, Upload, Clock, Star, MapPin } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface DataPointPopupProps {
  avgRating: number;
  avgDownload: number;
  avgUpload: number;
  avgPing: number;
  totalSubmissions: number;
}

export default function DataPointPopup({
  avgRating,
  avgDownload,
  avgUpload,
  avgPing,
  totalSubmissions,
}: DataPointPopupProps) {
  const getSignalQuality = (download: number) => {
    if (download >= 80) return { label: 'Excellent', color: 'bg-signal-excellent' };
    if (download >= 50) return { label: 'Good', color: 'bg-signal-good' };
    if (download >= 25) return { label: 'Fair', color: 'bg-signal-fair' };
    if (download >= 10) return { label: 'Weak', color: 'bg-signal-weak' };
    return { label: 'Poor', color: 'bg-signal-poor' };
  };

  const quality = getSignalQuality(avgDownload);

  return (
    <Card className="w-64" data-testid="card-datapopup">
      <CardHeader className="space-y-1 pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Signal Quality</CardTitle>
          <Badge className={quality.color} data-testid="badge-quality">
            {quality.label}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {totalSubmissions} data {totalSubmissions === 1 ? 'point' : 'points'}
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Star className="w-3.5 h-3.5" />
            <span>Rating</span>
          </div>
          <p className="text-sm font-semibold" data-testid="text-avg-rating">
            {avgRating.toFixed(1)} / 5
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Download className="w-3.5 h-3.5" />
            <span>Download</span>
          </div>
          <p className="text-sm font-semibold tabular-nums" data-testid="text-avg-download">
            {avgDownload.toFixed(1)} Mbps
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload</span>
          </div>
          <p className="text-sm font-semibold tabular-nums" data-testid="text-avg-upload">
            {avgUpload.toFixed(1)} Mbps
          </p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>Ping</span>
          </div>
          <p className="text-sm font-semibold tabular-nums" data-testid="text-avg-ping">
            {avgPing.toFixed(0)} ms
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
