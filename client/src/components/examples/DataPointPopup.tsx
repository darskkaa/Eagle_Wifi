import DataPointPopup from '../DataPointPopup';

export default function DataPointPopupExample() {
  return (
    <DataPointPopup
      avgRating={4.2}
      avgDownload={75.3}
      avgUpload={32.1}
      avgPing={18.5}
      totalSubmissions={12}
    />
  );
}
