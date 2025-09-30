import SpeedTestCard from '../SpeedTestCard';

export default function SpeedTestCardExample() {
  return (
    <div className="max-w-sm">
      <SpeedTestCard onTestComplete={(result) => console.log('Speed test complete:', result)} />
    </div>
  );
}
