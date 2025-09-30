import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { MapPin, Loader2, X } from 'lucide-react';
import RatingInput from './RatingInput';
import SpeedTestCard from './SpeedTestCard';
import { useToast } from '@/hooks/use-toast';
import { queryClient, apiRequest } from '@/lib/queryClient';
import type { InsertWifiData } from '../../../shared/schema';

interface SubmissionFormProps {
  onSubmit?: () => void;
  onLocationUpdate?: (location: { lat: number; lng: number; accuracy: number }) => void;
}

export default function SubmissionForm({ onSubmit, onLocationUpdate }: SubmissionFormProps) {
  const [rating, setRating] = useState(3);
  const [location, setLocation] = useState<{ lat: number; lng: number; accuracy: number } | null>(null);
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
          const userLat = position.coords.latitude;
          const userLng = position.coords.longitude;
          const accuracy = position.coords.accuracy;
          
              const newLocation = {
                lat: userLat,
                lng: userLng,
                accuracy: accuracy,
              };
          setLocation(newLocation);
          setLoadingLocation(false);
          
          // Notify parent component of location update
          if (onLocationUpdate) {
            onLocationUpdate(newLocation);
          }
          
          // Show success message with accuracy info
          toast({
            title: 'Location captured successfully!',
            description: `Accuracy: ±${Math.round(accuracy)}m`,
          });
          
          console.log('User location:', { lat: userLat, lng: userLng, accuracy });
        },
        (error) => {
          console.error('Error getting location:', error);
          setLocation({ lat: 26.4619, lng: -81.7724 });
          setLoadingLocation(false);
          
          let errorMessage = 'Using default location (Holmes Hall)';
          switch (error.code) {
            case error.PERMISSION_DENIED:
              errorMessage = 'Location access denied. Using default location.';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMessage = 'Location unavailable. Using default location.';
              break;
            case error.TIMEOUT:
              errorMessage = 'Location request timed out. Using default location.';
              break;
          }
          
          toast({
            title: 'Location Error',
            description: errorMessage,
            variant: 'destructive',
          });
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 minutes
        }
      );
        } else {
          setLocation({ lat: 26.4619, lng: -81.7724, accuracy: 100 });
          setLoadingLocation(false);
      toast({
        title: 'Geolocation not supported',
        description: 'Using default location (Holmes Hall)',
        variant: 'destructive',
      });
    }
  };

  const submitMutation = useMutation({
    mutationFn: async (data: InsertWifiData) => {
      const response = await apiRequest('POST', '/api/submit', data);
      return response.json();
    },
    onSuccess: () => {
      console.log('Submission successful, calling onSubmit callback');
      queryClient.invalidateQueries({ queryKey: ['/api/data'] });
      toast({
        title: 'Submission successful!',
        description: 'Thank you for contributing to the heatmap',
      });
      // Reset form state
      setSpeedTestResult(null);
      setRating(3);
      if (onSubmit) {
        console.log('Calling onSubmit callback');
        onSubmit();
      } else {
        console.log('onSubmit callback not provided');
      }
    },
    onError: (error) => {
      console.log('Submission failed:', error);
      toast({
        title: 'Submission failed',
        description: error instanceof Error ? error.message : 'Failed to submit data',
        variant: 'destructive',
      });
      // Close the sheet even on error
      if (onSubmit) {
        console.log('Calling onSubmit callback on error');
        onSubmit();
      }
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
    <Card data-testid="card-submission" className="relative z-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Submit Wi-Fi Data</CardTitle>
            <CardDescription>
              Help improve campus connectivity by sharing your signal quality
            </CardDescription>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              console.log('Close button clicked');
              if (onSubmit) {
                onSubmit();
              }
            }}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Your Location
              </Label>
              {loadingLocation ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Getting your precise location...
                </div>
              ) : location ? (
                <div className="space-y-1">
                  <div className="text-sm text-muted-foreground font-mono" data-testid="text-location">
                    {location.lat.toFixed(6)}, {location.lng.toFixed(6)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    This will be plotted on the heatmap
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={getLocation}
                    className="text-xs"
                  >
                    Update Location
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Button variant="outline" size="sm" onClick={getLocation} data-testid="button-get-location">
                    Get Current Location
                  </Button>
                  <div className="text-xs text-muted-foreground">
                    Allow location access to plot your data point accurately
                  </div>
                </div>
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
