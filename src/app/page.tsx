"use client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BookingWidget from "@/components/BookingWidget";
import RoomsSection from "@/components/RoomsSection";
import DirectBookingBanner from "@/components/DirectBookingBanner";
import DealsPreviewSection from "@/components/DealsPreviewSection";
import ReviewsSection from "@/components/ReviewsSection";
import HotelInfoSection from "@/components/HotelInfoSection";
import PoliciesSection from "@/components/PoliciesSection";
import Footer from "@/components/Footer";
import SocialProofBar from "@/components/SocialProofToast";
import AiConcierge from "@/components/AiConcierge";
import BookingBar from "@/components/BookingBar";
import RoomConfigModal from "@/components/RoomConfigModal";

export default function Home() {
  return (
    <>
      <SocialProofBar />
      <Navbar />
      <HeroSection />
      <BookingWidget />
      <RoomsSection />
      <DirectBookingBanner />
      <DealsPreviewSection />
      <ReviewsSection />
      <HotelInfoSection />
      <PoliciesSection />
      <Footer />
      <div className="h-16 bg-text" />
      <BookingBar />
      <RoomConfigModal />
      <AiConcierge />
    </>
  );
}
