"use client";
import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ComparisonHeader, ComparisonTable } from "@/components/comparison";
import { rooms } from "@/lib/mock-data";

function CompareContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedRooms, setSelectedRooms] = useState<typeof rooms>([]);

  useEffect(() => {
    // Get room IDs from query params (e.g., ?rooms=1,2,4)
    const roomIds = searchParams.get("rooms");
    
    if (roomIds) {
      const ids = roomIds.split(",").map(id => parseInt(id, 10));
      const filteredRooms = rooms.filter(room => ids.includes(room.id));
      
      // Limit to 4 rooms maximum
      setSelectedRooms(filteredRooms.slice(0, 4));
    } else {
      // Default: show first 3 rooms if no query params
      setSelectedRooms(rooms.slice(0, 3));
    }
  }, [searchParams]);

  const handleClearAll = () => {
    router.push("/");
  };

  const handleSelectRoom = (roomId: number) => {
    // Redirect to checkout or show modal
    // For now, redirect to home with room selected
    router.push(`/?selectedRoom=${roomId}`);
  };

  if (selectedRooms.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-[#F5F0E8] flex items-center justify-center">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-semibold text-text mb-2">
              No Rooms Selected
            </h2>
            <p className="text-muted mb-6">
              Please select rooms to compare from the rooms page.
            </p>
            <button
              onClick={() => router.push("/")}
              className="px-6 py-3 bg-[#2D6A4F] text-white rounded-full font-medium hover:bg-[#245A42] transition-colors"
            >
              Browse Rooms
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[#F5F0E8]">
        <ComparisonHeader
          roomCount={selectedRooms.length}
          onClearAll={handleClearAll}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ComparisonTable
            rooms={selectedRooms}
            onSelectRoom={handleSelectRoom}
          />
        </div>

        {/* Helper text for mobile */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <p className="text-sm text-muted text-center md:hidden">
            Swipe horizontally to view all features
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cta"></div>
      </div>
    }>
      <CompareContent />
    </Suspense>
  );
}
