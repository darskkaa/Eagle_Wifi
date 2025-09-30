import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Wifi, Download, Upload, Clock } from 'lucide-react';

interface SpeedTestResult {
  download: number;
  upload: number;
  ping: number;
}

interface SpeedTestCardProps {
  onTestComplete?: (result: SpeedTestResult) => void;
}

export default function SpeedTestCard({ onTestComplete }: SpeedTestCardProps) {
  const [testing, setTesting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<SpeedTestResult | null>(null);

  const runSpeedTest = async () => {
    setTesting(true);
    setProgress(0);
    setResult(null);

    const simulateTest = () => {
      return new Promise<SpeedTestResult>((resolve) => {
        const interval = setInterval(() => {
          setProgress((prev) => {
            const next = prev + 10;
            if (next >= 100) {
              clearInterval(interval);
              const testResult = {
                download: Math.random() * 100 + 50,
                upload: Math.random() * 50 + 20,
                ping: Math.random() * 30 + 10,
              };
              resolve(testResult);
            }
            return next;
          });
        }, 200);
      });
    };

    const testResult = await simulateTest();
    setResult(testResult);
    setTesting(false);
    
    if (onTestComplete) {
      onTestComplete(testResult);
    }
  };

  return (
    <Card data-testid="card-speedtest">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wifi className="w-5 h-5" />
          Speed Test
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {!result && !testing && (
          <Button 
            onClick={runSpeedTest} 
            className="w-full"
            data-testid="button-run-speedtest"
          >
            Run Speed Test
          </Button>
        )}

        {testing && (
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Testing connection...</p>
            <Progress value={progress} data-testid="progress-speedtest" />
            <p className="text-xs text-center text-muted-foreground">{progress}%</p>
          </div>
        )}

        {result && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Download className="w-3 h-3" />
                  <span>Download</span>
                </div>
                <p className="text-2xl font-bold tabular-nums" data-testid="text-download">
                  {result.download.toFixed(1)}
                </p>
                <p className="text-xs text-muted-foreground">Mbps</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Upload className="w-3 h-3" />
                  <span>Upload</span>
                </div>
                <p className="text-2xl font-bold tabular-nums" data-testid="text-upload">
                  {result.upload.toFixed(1)}
                </p>
                <p className="text-xs text-muted-foreground">Mbps</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span>Ping</span>
                </div>
                <p className="text-2xl font-bold tabular-nums" data-testid="text-ping">
                  {result.ping.toFixed(0)}
                </p>
                <p className="text-xs text-muted-foreground">ms</p>
              </div>
            </div>
            <Button 
              onClick={runSpeedTest} 
              variant="outline" 
              className="w-full"
              data-testid="button-retest"
            >
              Test Again
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
