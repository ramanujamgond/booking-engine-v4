"use client";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BookingWidget from "@/components/BookingWidget";
import RoomsSection from "@/components/RoomsSection";
import DirectBookingBanner from "@/components/DirectBookingBanner";
import ReviewsSection from "@/components/ReviewsSection";
import HotelInfoSection from "@/components/HotelInfoSection";
import Footer from "@/components/Footer";
import SocialProofBar from "@/components/SocialProofToast";
import AiConcierge from "@/components/AiConcierge";
import BookingBar from "@/components/BookingBar";
import RoomConfigModal from "@/components/RoomConfigModal";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Home() {
  return (
    <>
      <SocialProofBar />
      <Navbar />
      <HeroSection />
      <BookingWidget />
      <RoomsSection />
      <DirectBookingBanner />
      <ReviewsSection />
      <HotelInfoSection />
      <Footer />
      <div className="h-16 bg-text" />
      <BookingBar />
      <RoomConfigModal />
      <AiConcierge />
      <ThemeSwitcher />
    </>
  );
}
