import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { MapPin, Loader2 } from 'lucide-react';
import RatingInput from './RatingInput';
import SpeedTestCard from './SpeedTestCard';
import { useToast } from '@/hooks/use-toast';
import { queryClient, apiRequest } from '@/lib/queryClient';
import type { InsertWifiData } from '../../../shared/schema';

interface SubmissionFormProps {
  onSubmit?: () => void;
}

export default function SubmissionForm({ onSubmit }: SubmissionFormProps) {
  const [rating, setRating] = useState(3);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [speedTestResult, setSpeedTestResult] = useState<{
    download: number;
    upload: number;
    ping: number;
  } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = () => {
    setLoadingLocation(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
          setLoadingLocation(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocation({ lat: 26.4619, lng: -81.7724 });
          setLoadingLocation(false);
          toast({
            title: 'Location access denied',
            description: 'Using default location (Holmes Hall)',
            variant: 'destructive',
          });
        }
      );
    } else {
      setLocation({ lat: 26.4619, lng: -81.7724 });
      setLoadingLocation(false);
    }
  };

  const submitMutation = useMutation({
    mutationFn: async (data: InsertWifiData) => {
      const response = await apiRequest('POST', '/api/submit', data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/data'] });
      toast({
        title: 'Submission successful!',
        description: 'Thank you for contributing to the heatmap',
      });
      setSpeedTestResult(null);
      if (onSubmit) {
        onSubmit();
      }
    },
    onError: (error) => {
      toast({
        title: 'Submission failed',
        description: error instanceof Error ? error.message : 'Failed to submit data',
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = () => {
    if (!location || !speedTestResult) {
      toast({
        title: 'Missing data',
        description: 'Please run a speed test before submitting',
        variant: 'destructive',
      });
      return;
    }

    submitMutation.mutate({
      latitude: location.lat,
      longitude: location.lng,
      rating,
      downloadMbps: speedTestResult.download,
      uploadMbps: speedTestResult.upload,
      pingMs: speedTestResult.ping,
    });
  };

  return (
    <Card data-testid="card-submission">
      <CardHeader>
        <CardTitle>Submit Wi-Fi Data</CardTitle>
        <CardDescription>
          Help improve campus connectivity by sharing your signal quality
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location
          </Label>
          {loadingLocation ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              Getting location...
            </div>
          ) : location ? (
            <div className="text-sm text-muted-foreground font-mono" data-testid="text-location">
              {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
            </div>
          ) : (
            <Button variant="outline" size="sm" onClick={getLocation} data-testid="button-get-location">
              Get Current Location
            </Button>
          )}
        </div>

        <div className="space-y-2">
          <Label>Signal Quality Rating</Label>
          <RatingInput value={rating} onChange={setRating} />
        </div>

        <SpeedTestCard onTestComplete={setSpeedTestResult} />

        <Button
          onClick={handleSubmit}
          disabled={!location || !speedTestResult || submitMutation.isPending}
          className="w-full"
          data-testid="button-submit"
        >
          {submitMutation.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Submitting...
            </>
          ) : (
            'Submit Data Point'
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
