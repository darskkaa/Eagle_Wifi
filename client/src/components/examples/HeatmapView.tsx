import HeatmapView from '../HeatmapView';

export default function HeatmapViewExample() {
  const mockData = [
    { lat: 26.4619, lng: -81.7724, intensity: 0.8 },
    { lat: 26.4621, lng: -81.7726, intensity: 0.6 },
    { lat: 26.4618, lng: -81.7722, intensity: 0.9 },
    { lat: 26.4620, lng: -81.7725, intensity: 0.7 },
  ];

  return (
    <div className="h-[500px] w-full">
      <HeatmapView data={mockData} />
    </div>
  );
}
