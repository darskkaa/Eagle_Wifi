import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Wifi, Download, Upload, Clock, AlertCircle } from 'lucide-react';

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
  const [error, setError] = useState<string | null>(null);
  const [currentTest, setCurrentTest] = useState<string>('');

  const measurePing = async (): Promise<number> => {
    const pings: number[] = [];
    const numTests = 5;

    for (let i = 0; i < numTests; i++) {
      const start = performance.now();
      try {
        await fetch('/api/ping', { method: 'GET' });
        const end = performance.now();
        pings.push(end - start);
      } catch (err) {
        console.error('Ping test failed:', err);
      }
    }

    if (pings.length === 0) {
      throw new Error('All ping tests failed');
    }

    return pings.reduce((sum, ping) => sum + ping, 0) / pings.length;
  };

  const measureDownloadSpeed = async (): Promise<number> => {
    const testFileUrl = 'https://cdn.jsdelivr.net/npm/lodash@4.17.21/lodash.min.js';
    
    const start = performance.now();
    const response = await fetch(testFileUrl, { 
      method: 'GET',
      cache: 'no-store'
    });
    
    if (!response.ok) {
      throw new Error('Download test failed');
    }

    const blob = await response.blob();
    const end = performance.now();
    
    const fileSizeInBytes = blob.size;
    const durationInSeconds = (end - start) / 1000;
    const speedInBps = fileSizeInBytes / durationInSeconds;
    const speedInMbps = (speedInBps * 8) / (1024 * 1024);
    
    return speedInMbps;
  };

  const measureUploadSpeed = async (): Promise<number> => {
    const dataSize = 1024 * 1024;
    const testData = new Array(dataSize).fill('x').join('');
    
    const start = performance.now();
    const response = await fetch('/api/speed-test', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: testData }),
    });
    const end = performance.now();

    if (!response.ok) {
      throw new Error('Upload test failed');
    }

    const durationInSeconds = (end - start) / 1000;
    const speedInBps = dataSize / durationInSeconds;
    const speedInMbps = (speedInBps * 8) / (1024 * 1024);
    
    return speedInMbps;
  };

  const runSpeedTest = async () => {
    setTesting(true);
    setProgress(0);
    setResult(null);
    setError(null);

    try {
      setCurrentTest('Measuring ping...');
      setProgress(10);
      const ping = await measurePing();
      setProgress(33);

      setCurrentTest('Testing download speed...');
      const download = await measureDownloadSpeed();
      setProgress(66);

      setCurrentTest('Testing upload speed...');
      const upload = await measureUploadSpeed();
      setProgress(100);

      const testResult = {
        download: Math.max(0, download),
        upload: Math.max(0, upload),
        ping: Math.max(0, ping),
      };

      setResult(testResult);
      setCurrentTest('');
      
      if (onTestComplete) {
        onTestComplete(testResult);
      }
    } catch (err) {
      console.error('Speed test error:', err);
      setError(err instanceof Error ? err.message : 'Speed test failed. Please try again.');
      setCurrentTest('');
    } finally {
      setTesting(false);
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
        {!result && !testing && !error && (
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
            <p className="text-sm text-muted-foreground">{currentTest}</p>
            <Progress value={progress} data-testid="progress-speedtest" />
            <p className="text-xs text-center text-muted-foreground">{progress}%</p>
          </div>
        )}

        {error && (
          <div className="space-y-3">
            <div className="flex items-start gap-2 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <AlertCircle className="w-4 h-4 text-destructive mt-0.5" />
              <div className="flex-1">
                <p className="text-sm text-destructive font-medium">Test Failed</p>
                <p className="text-xs text-destructive/80 mt-1">{error}</p>
              </div>
            </div>
            <Button 
              onClick={runSpeedTest} 
              variant="outline" 
              className="w-full"
              data-testid="button-retry"
            >
              Try Again
            </Button>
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
