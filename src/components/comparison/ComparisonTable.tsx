"use client";
import Image from "next/image";
import FeatureRow from "./FeatureRow";
import SelectRoomButton from "./SelectRoomButton";

interface Room {
  id: number;
  name: string;
  description: string;
  size: string;
  maxGuests: number;
  bedType: string;
  image: string;
  baseRate: number;
  currency: string;
  highlights: string[];
  inclusions: string[];
  available: number;
}

interface ComparisonTableProps {
  rooms: Room[];
  onSelectRoom: (roomId: number) => void;
}

export default function ComparisonTable({ rooms, onSelectRoom }: ComparisonTableProps) {
  // Extract view type from highlights (simplified logic)
  const getView = (highlights: string[]) => {
    const viewHighlight = highlights.find(h => h.toLowerCase().includes("view") || h.toLowerCase().includes("ocean") || h.toLowerCase().includes("garden"));
    if (viewHighlight?.toLowerCase().includes("ocean")) return "Ocean View";
    if (viewHighlight?.toLowerCase().includes("garden")) return "Garden View";
    if (viewHighlight?.toLowerCase().includes("lagoon")) return "Lagoon View";
    return "Standard View";
  };

  // Check if room has balcony/terrace
  const hasBalcony = (highlights: string[]) => {
    return highlights.some(h => 
      h.toLowerCase().includes("balcony") || 
      h.toLowerCase().includes("terrace") || 
      h.toLowerCase().includes("deck")
    );
  };

  // Check if room has bathtub
  const hasBathtub = (highlights: string[]) => {
    return highlights.some(h => 
      h.toLowerCase().includes("tub") || 
      h.toLowerCase().includes("bath")
    );
  };

  // Check if room has pool
  const hasPool = (highlights: string[]) => {
    return highlights.some(h => 
      h.toLowerCase().includes("pool") || 
      h.toLowerCase().includes("plunge")
    );
  };

  // Check amenities
  const hasWifi = (inclusions: string[]) => inclusions.some(i => i.toLowerCase().includes("wifi"));
  const hasMiniBar = (inclusions: string[]) => inclusions.some(i => i.toLowerCase().includes("mini bar"));

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Room Images */}
          <div className="grid grid-cols-[200px_repeat(auto-fit,minmax(250px,1fr))] gap-4 border-b border-border-light bg-white">
            <div className="px-4 py-3 font-medium text-text sticky left-0 bg-white border-r border-border-light">
              Room
            </div>
            {rooms.map((room) => (
              <div key={room.id} className="p-4">
                <div className="relative w-full h-40 rounded-lg overflow-hidden mb-3">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-heading font-semibold text-text mb-1">
                  {room.name}
                </h3>
                <p className="text-sm text-muted line-clamp-2">
                  {room.description}
                </p>
              </div>
            ))}
          </div>

          {/* Price */}
          <FeatureRow
            label="Price per Night"
            values={rooms.map(room => `${room.currency} $${room.baseRate}`)}
          />

          {/* Size */}
          <FeatureRow
            label="Room Size"
            values={rooms.map(room => room.size)}
          />

          {/* Max Guests */}
          <FeatureRow
            label="Max Guests"
            values={rooms.map(room => `${room.maxGuests} guests`)}
          />

          {/* Bed Type */}
          <FeatureRow
            label="Bed Configuration"
            values={rooms.map(room => room.bedType)}
          />

          {/* View */}
          <FeatureRow
            label="View"
            values={rooms.map(room => getView(room.highlights))}
          />

          {/* Balcony */}
          <FeatureRow
            label="Balcony/Terrace"
            values={rooms.map(room => hasBalcony(room.highlights))}
          />

          {/* Bathtub */}
          <FeatureRow
            label="Bathtub"
            values={rooms.map(room => hasBathtub(room.highlights))}
          />

          {/* Pool */}
          <FeatureRow
            label="Private Pool"
            values={rooms.map(room => hasPool(room.highlights))}
          />

          {/* WiFi */}
          <FeatureRow
            label="Free WiFi"
            values={rooms.map(room => hasWifi(room.inclusions))}
          />

          {/* Mini Bar */}
          <FeatureRow
            label="Mini Bar"
            values={rooms.map(room => hasMiniBar(room.inclusions))}
          />

          {/* Inclusions */}
          <FeatureRow
            label="Inclusions"
            values={rooms.map(room => room.inclusions)}
          />

          {/* Select Button */}
          <div className="grid grid-cols-[200px_repeat(auto-fit,minmax(250px,1fr))] gap-4 bg-[#F5F0E8]">
            <div className="px-4 py-4 sticky left-0 bg-[#F5F0E8] border-r border-border-light" />
            {rooms.map((room) => (
              <div key={room.id} className="px-4 py-4">
                <SelectRoomButton
                  roomId={room.id}
                  roomName={room.name}
                  available={room.available}
                  onSelect={onSelectRoom}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
