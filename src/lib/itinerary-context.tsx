"use client";
import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export interface ItineraryItem {
  id: string;
  type: 'room' | 'package' | 'experience' | 'addon' | 'dining' | 'spa' | 'activity';
  serviceId: string;
  serviceName: string;
  serviceImage: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  duration: number; // minutes
  price: number;
  participants?: { adults: number; children: number };
  notes?: string;
  category?: string;
}

export interface Itinerary {
  id: string;
  guestId?: string;
  bookingId?: string;
  checkIn: string;
  checkOut: string;
  items: ItineraryItem[];
  totalCost: number;
  status: 'draft' | 'confirmed' | 'completed';
  createdAt: string;
  updatedAt: string;
}

interface ItineraryContextType {
  itinerary: Itinerary | null;
  createItinerary: (checkIn: string, checkOut: string) => void;
  addItem: (item: Omit<ItineraryItem, 'id'>) => void;
  removeItem: (itemId: string) => void;
  updateItem: (itemId: string, updates: Partial<ItineraryItem>) => void;
  moveItem: (itemId: string, newDate: string, newStartTime: string) => void;
  clearItinerary: () => void;
  hasConflict: (date: string, startTime: string, endTime: string, excludeId?: string) => boolean;
  getItemsByDate: (date: string) => ItineraryItem[];
  getDates: () => string[];
  saveItinerary: () => void;
  loadItinerary: (id: string) => void;
  exportToPDF: () => void;
  shareItinerary: () => string;
}

const ItineraryContext = createContext<ItineraryContextType | null>(null);

export function ItineraryProvider({ children }: { children: ReactNode }) {
  const [itinerary, setItinerary] = useState<Itinerary | null>(() => {
    // Load from localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('hotelkite_itinerary');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return null;
        }
      }
    }
    return null;
  });

  // Save to localStorage whenever itinerary changes
  useEffect(() => {
    if (itinerary && typeof window !== 'undefined') {
      localStorage.setItem('hotelkite_itinerary', JSON.stringify(itinerary));
    }
  }, [itinerary]);

  const createItinerary = (checkIn: string, checkOut: string) => {
    const newItinerary: Itinerary = {
      id: 'ITN' + Date.now().toString(36).toUpperCase(),
      checkIn,
      checkOut,
      items: [],
      totalCost: 0,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setItinerary(newItinerary);
  };

  const addItem = (item: Omit<ItineraryItem, 'id'>) => {
    if (!itinerary) return;

    const newItem: ItineraryItem = {
      ...item,
      id: 'ITM' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5),
    };

    setItinerary(prev => {
      if (!prev) return prev;
      const items = [...prev.items, newItem];
      const totalCost = items.reduce((sum, i) => sum + i.price, 0);
      return {
        ...prev,
        items,
        totalCost,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const removeItem = (itemId: string) => {
    setItinerary(prev => {
      if (!prev) return prev;
      const items = prev.items.filter(i => i.id !== itemId);
      const totalCost = items.reduce((sum, i) => sum + i.price, 0);
      return {
        ...prev,
        items,
        totalCost,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const updateItem = (itemId: string, updates: Partial<ItineraryItem>) => {
    setItinerary(prev => {
      if (!prev) return prev;
      const items = prev.items.map(i => 
        i.id === itemId ? { ...i, ...updates } : i
      );
      const totalCost = items.reduce((sum, i) => sum + i.price, 0);
      return {
        ...prev,
        items,
        totalCost,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const moveItem = (itemId: string, newDate: string, newStartTime: string) => {
    setItinerary(prev => {
      if (!prev) return prev;
      const items = prev.items.map(i => {
        if (i.id === itemId) {
          // Calculate new end time based on duration
          const [hours, minutes] = newStartTime.split(':').map(Number);
          const startMinutes = hours * 60 + minutes;
          const endMinutes = startMinutes + i.duration;
          const endHours = Math.floor(endMinutes / 60);
          const endMins = endMinutes % 60;
          const newEndTime = `${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`;
          
          return {
            ...i,
            date: newDate,
            startTime: newStartTime,
            endTime: newEndTime,
          };
        }
        return i;
      });
      return {
        ...prev,
        items,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const clearItinerary = () => {
    setItinerary(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('hotelkite_itinerary');
    }
  };

  const hasConflict = (date: string, startTime: string, endTime: string, excludeId?: string): boolean => {
    if (!itinerary) return false;

    const itemsOnDate = itinerary.items.filter(i => 
      i.date === date && (!excludeId || i.id !== excludeId)
    );

    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    const newStart = startH * 60 + startM;
    const newEnd = endH * 60 + endM;

    return itemsOnDate.some(item => {
      const [itemStartH, itemStartM] = item.startTime.split(':').map(Number);
      const [itemEndH, itemEndM] = item.endTime.split(':').map(Number);
      const itemStart = itemStartH * 60 + itemStartM;
      const itemEnd = itemEndH * 60 + itemEndM;

      // Check for overlap
      return (newStart < itemEnd && newEnd > itemStart);
    });
  };

  const getItemsByDate = (date: string): ItineraryItem[] => {
    if (!itinerary) return [];
    return itinerary.items
      .filter(i => i.date === date)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const getDates = (): string[] => {
    if (!itinerary) return [];
    const dates: string[] = [];
    const start = new Date(itinerary.checkIn);
    const end = new Date(itinerary.checkOut);
    
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      dates.push(d.toISOString().split('T')[0]);
    }
    
    return dates;
  };

  const saveItinerary = () => {
    if (!itinerary) return;
    // Already saved to localStorage via useEffect
    alert('Itinerary saved successfully!');
  };

  const loadItinerary = (id: string) => {
    // Mock load - in real app would fetch from API
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('hotelkite_itinerary');
      if (saved) {
        try {
          const loaded = JSON.parse(saved);
          if (loaded.id === id) {
            setItinerary(loaded);
          }
        } catch (e) {
          console.error('Failed to load itinerary');
        }
      }
    }
  };

  const exportToPDF = () => {
    if (!itinerary) return;
    // Mock PDF export
    alert('PDF export feature coming soon! Your itinerary will be downloaded.');
  };

  const shareItinerary = (): string => {
    if (!itinerary) return '';
    // Mock share - generate shareable link
    const shareUrl = `${window.location.origin}/itinerary/${itinerary.id}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Itinerary link copied to clipboard!');
    return shareUrl;
  };

  return (
    <ItineraryContext.Provider value={{
      itinerary,
      createItinerary,
      addItem,
      removeItem,
      updateItem,
      moveItem,
      clearItinerary,
      hasConflict,
      getItemsByDate,
      getDates,
      saveItinerary,
      loadItinerary,
      exportToPDF,
      shareItinerary,
    }}>
      {children}
    </ItineraryContext.Provider>
  );
}

export function useItinerary() {
  const ctx = useContext(ItineraryContext);
  if (!ctx) throw new Error("useItinerary must be used within ItineraryProvider");
  return ctx;
}
