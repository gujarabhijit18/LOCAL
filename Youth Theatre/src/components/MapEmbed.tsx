import { MapPin } from 'lucide-react';

interface MapEmbedProps {
  mapUrl: string;
  title: string;
}

const MapEmbed = ({ mapUrl, title }: MapEmbedProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="p-4 bg-gov-blue text-white">
        <div className="flex items-center">
          <MapPin className="w-5 h-5 mr-2" />
          <h3 className="font-semibold">{title}</h3>
        </div>
      </div>
      <div className="relative w-full aspect-video">
        <iframe
          src={mapUrl}
          title={title}
          frameBorder="0"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    </div>
  );
};

export default MapEmbed;
