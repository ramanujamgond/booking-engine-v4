"use client";
import { useState, useEffect } from "react";
import { useItinerary } from "@/lib/itinerary-context";
import { useBooking } from "@/lib/booking-context";
import { 
  Calendar, Clock, Plus, X, Sparkles, ChevronLeft, ChevronRight,
  AlertCircle, Check, Trash2, Download, Share2, Save
} from "lucide-react";
import {
  diningTimeSlots,
  spaTimeSlots,
  activityTimeSlots,
  aiItineraryTemplates,
  generateAISuggestions,
  type ServiceWithTimeSlots,
} from "@/lib/mock-data";

interface ItineraryBuilderProps {
  checkIn: string;
  checkOut: string;
  onClose: () => void;
  onComplete?: () => void;
}

export default function ItineraryBuilder({ checkIn, checkOut, onClose, onComplete }: ItineraryBuilderProps) {
  const { itinerary, createItinerary, addItem, removeItem, getItemsByDate, getDates, hasConflict, exportToPDF, shareItinerary } = useItinerary();
  const { fp } = useBooking();
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [view, setView] = useState<'timeline' | 'services' | 'ai'>('timeline');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'dining' | 'spa' | 'activity'>('all');
  const [showConflictAlert, setShowConflictAlert] = useState(false);
  const [selectedAITemplate, setSelectedAITemplate] = useState<string | null>(null);

  // Initialize itinerary if not exists
  useEffect(() => {
    if (!itinerary) {
      createItinerary(checkIn, checkOut);
    }
  }, [itinerary, checkIn, checkOut, createItinerary]);

  // Set initial selected date
  useEffect(() => {
    if (itinerary && !selectedDate) {
      const dates = getDates();
      if (dates.length > 0) {
        setSelectedDate(dates[0]);
      }
    }
  }, [itinerary, selectedDate, getDates]);

  if (!itinerary || !selectedDate) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cta"></div>
      </div>
    );
  }

  const dates = getDates();
  const currentDateIndex = dates.indexOf(selectedDate);
  const itemsForDate = getItemsByDate(selectedDate);

  // Get all available services
  const allServices: ServiceWithTimeSlots[] = [
    ...diningTimeSlots,
    ...spaTimeSlots,
    ...activityTimeSlots,
  ];

  const filteredServices = selectedCategory === 'all' 
    ? allServices 
    : allServices.filter(s => s.type === selectedCategory);

  // Helper function to get service image by ID
  const getServiceImage = (serviceId: string): string => {
    const service = allServices.find(s => s.serviceId === serviceId);
    if (service) return service.image;
    
    // Fallback images for experiences and other services
    if (serviceId.includes('sunset') || serviceId.includes('cruise')) return 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80';
    if (serviceId.includes('snorkel')) return 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80';
    if (serviceId.includes('water-sport') || serviceId.includes('jet-ski')) return 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=400&q=80';
    if (serviceId.includes('island') || serviceId.includes('tour')) return 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&q=80';
    if (serviceId.includes('dive') || serviceId.includes('diving')) return 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80';
    
    // Default hotel/resort image
    return 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80';
  };

  const handleAddService = (service: ServiceWithTimeSlots, timeSlot: string) => {
    // Calculate end time
    const [hours, minutes] = timeSlot.split(':').map(Number);
    const startMinutes = hours * 60 + minutes;
    const endMinutes = startMinutes + service.duration;
    const endHours = Math.floor(endMinutes / 60);
    const endMins = endMinutes % 60;
    const endTime = `${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`;

    // Check for conflicts
    if (hasConflict(selectedDate, timeSlot, endTime)) {
      setShowConflictAlert(true);
      setTimeout(() => setShowConflictAlert(false), 3000);
      return;
    }

    addItem({
      type: 'addon',
      serviceId: service.serviceId,
      serviceName: service.serviceName,
      serviceImage: service.image,
      date: selectedDate,
      startTime: timeSlot,
      endTime,
      duration: service.duration,
      price: service.price,
      category: service.category,
    });
  };

  const handleApplyAITemplate = (templateId: string) => {
    const template = aiItineraryTemplates.find(t => t.id === templateId);
    if (!template) return;

    // Clear existing items
    itinerary.items.forEach(item => removeItem(item.id));

    // Add template items
    template.items.forEach(item => {
      const itemDate = new Date(checkIn);
      itemDate.setDate(itemDate.getDate() + (item.day - 1));
      const dateStr = itemDate.toISOString().split('T')[0];

      // Calculate end time
      const [hours, minutes] = item.time.split(':').map(Number);
      const startMinutes = hours * 60 + minutes;
      const endMinutes = startMinutes + item.duration;
      const endHours = Math.floor(endMinutes / 60);
      const endMins = endMinutes % 60;
      const endTime = `${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`;

      addItem({
        type: 'addon',
        serviceId: item.serviceId,
        serviceName: item.serviceName,
        serviceImage: getServiceImage(item.serviceId),
        date: dateStr,
        startTime: item.time,
        endTime,
        duration: item.duration,
        price: item.price,
        notes: item.reason,
      });
    });

    setSelectedAITemplate(templateId);
    setView('timeline');
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${String(minutes).padStart(2, '0')} ${period}`;
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border-light">
          <div>
            <h2 className="text-lg font-heading font-semibold">Build Your Itinerary</h2>
            <p className="text-xs text-muted">Plan your perfect stay with personalized activities</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportToPDF}
              className="p-2 hover:bg-bg rounded-lg transition-colors"
              title="Export PDF"
            >
              <Download className="w-4 h-4 text-muted" />
            </button>
            <button
              onClick={shareItinerary}
              className="p-2 hover:bg-bg rounded-lg transition-colors"
              title="Share"
            >
              <Share2 className="w-4 h-4 text-muted" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-bg rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-muted" />
            </button>
          </div>
        </div>

        {/* View Tabs */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border-light bg-bg">
          <button
            onClick={() => setView('timeline')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === 'timeline' ? 'bg-white text-cta shadow-sm' : 'text-muted hover:text-text'
            }`}
          >
            <Calendar className="w-4 h-4 inline mr-1.5" />
            Timeline
          </button>
          <button
            onClick={() => setView('services')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === 'services' ? 'bg-white text-cta shadow-sm' : 'text-muted hover:text-text'
            }`}
          >
            <Plus className="w-4 h-4 inline mr-1.5" />
            Add Services
          </button>
          <button
            onClick={() => setView('ai')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              view === 'ai' ? 'bg-white text-cta shadow-sm' : 'text-muted hover:text-text'
            }`}
          >
            <Sparkles className="w-4 h-4 inline mr-1.5" />
            AI Suggestions
          </button>
          
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-muted">Total:</span>
            <span className="text-sm font-semibold">{fp(itinerary.totalCost)}</span>
          </div>
        </div>

        {/* Conflict Alert */}
        {showConflictAlert && (
          <div className="mx-4 mt-3 p-3 bg-error/10 border border-error/20 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-error shrink-0" />
            <p className="text-xs text-error">Time slot conflict! Please choose a different time.</p>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {view === 'timeline' && (
            <div>
              {/* Date Navigator */}
              <div className="flex items-center justify-between mb-4">
                <button
                  onClick={() => currentDateIndex > 0 && setSelectedDate(dates[currentDateIndex - 1])}
                  disabled={currentDateIndex === 0}
                  className="p-2 hover:bg-bg rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                <div className="flex items-center gap-2 flex-wrap justify-center">
                  {dates.map((date, idx) => {
                    const itemCount = getItemsByDate(date).length;
                    return (
                      <button
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                          date === selectedDate
                            ? 'bg-cta text-white'
                            : 'bg-bg text-muted hover:bg-tag-bg'
                        }`}
                      >
                        <div>Day {idx + 1}</div>
                        <div className="text-[10px] opacity-80">{formatDate(date)}</div>
                        {itemCount > 0 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-white text-cta text-[10px] font-semibold rounded-full flex items-center justify-center shadow-sm">
                            {itemCount}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => currentDateIndex < dates.length - 1 && setSelectedDate(dates[currentDateIndex + 1])}
                  disabled={currentDateIndex === dates.length - 1}
                  className="p-2 hover:bg-bg rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Timeline for selected date */}
              <div className="bg-bg rounded-xl p-4">
                <h3 className="text-sm font-semibold mb-3">
                  Schedule for {formatDate(selectedDate)}
                </h3>
                
                {itemsForDate.length === 0 ? (
                  <div className="text-center py-12">
                    <Calendar className="w-12 h-12 text-muted mx-auto mb-3 opacity-30" />
                    <p className="text-sm text-muted mb-2">No activities scheduled for this day</p>
                    <button
                      onClick={() => setView('services')}
                      className="text-sm text-cta font-medium hover:underline"
                    >
                      Add services to your itinerary
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {itemsForDate.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-lg p-3 flex items-center gap-3 hover:shadow-sm transition-shadow"
                      >
                        <img
                          src={item.serviceImage || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80'}
                          alt={item.serviceName}
                          className="w-16 h-16 rounded-lg object-cover shrink-0"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80';
                          }}
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium">{item.serviceName}</p>
                          <p className="text-xs text-muted flex items-center gap-2 mt-0.5">
                            <Clock className="w-3 h-3" />
                            {formatTime(item.startTime)} - {formatTime(item.endTime)}
                            <span className="text-[10px]">({item.duration} min)</span>
                          </p>
                          {item.notes && (
                            <p className="text-[10px] text-muted italic mt-1">{item.notes}</p>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-sm font-semibold">{fp(item.price)}</p>
                          {item.category && (
                            <span className="text-[10px] text-muted">{item.category}</span>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="p-2 hover:bg-error/10 rounded-lg transition-colors shrink-0"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4 text-error" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {view === 'services' && (
            <div>
              {/* Category Filter */}
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                {[
                  { id: 'all', label: 'All Services' },
                  { id: 'dining', label: 'Dining' },
                  { id: 'spa', label: 'Spa & Wellness' },
                  { id: 'activity', label: 'Activities' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as any)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === cat.id
                        ? 'bg-cta text-white'
                        : 'bg-bg text-muted hover:bg-tag-bg'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredServices.map((service) => (
                  <div key={service.serviceId} className="bg-bg rounded-xl p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <img
                        src={service.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80'}
                        alt={service.serviceName}
                        className="w-20 h-20 rounded-lg object-cover shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold">{service.serviceName}</h4>
                        <p className="text-xs text-muted mt-0.5">
                          {service.duration} minutes · {fp(service.price)}
                        </p>
                        {service.category && (
                          <span className="inline-block text-[10px] bg-white px-2 py-0.5 rounded-full text-cta mt-1">
                            {service.category}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <p className="text-xs font-medium text-muted mb-2">Available times for {formatDate(selectedDate)}:</p>
                      <div className="flex flex-wrap gap-2">
                        {service.timeSlots.map((slot) => (
                          <button
                            key={slot.time}
                            onClick={() => slot.available && handleAddService(service, slot.time)}
                            disabled={!slot.available}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                              slot.available
                                ? 'bg-white text-text hover:bg-cta hover:text-white'
                                : 'bg-white/50 text-muted cursor-not-allowed line-through'
                            }`}
                          >
                            {formatTime(slot.time)}
                            {slot.remaining !== undefined && slot.remaining < 10 && (
                              <span className="ml-1 text-[9px] text-error">({slot.remaining} left)</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'ai' && (
            <div>
              <div className="bg-gradient-to-r from-cta/10 to-purple-500/10 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-6 h-6 text-cta shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold mb-1">AI-Powered Itinerary Suggestions</h3>
                    <p className="text-xs text-muted">
                      Let our AI create a personalized itinerary based on your travel style. Choose a template below and customize it to your preferences.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {aiItineraryTemplates.map((template) => (
                  <div
                    key={template.id}
                    className={`bg-bg rounded-xl p-4 border-2 transition-all cursor-pointer ${
                      selectedAITemplate === template.id
                        ? 'border-cta shadow-lg'
                        : 'border-transparent hover:border-cta/30'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-sm font-semibold">{template.name}</h4>
                        <p className="text-xs text-muted mt-0.5">{template.description}</p>
                      </div>
                      <span className="text-xs bg-white px-2 py-1 rounded-full text-cta font-medium capitalize shrink-0">
                        {template.travelType}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {template.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-white px-2 py-0.5 rounded-full text-muted">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted">{template.items.length} activities</p>
                        <p className="text-sm font-semibold">{fp(template.totalCost)}</p>
                      </div>
                      <button
                        onClick={() => handleApplyAITemplate(template.id)}
                        className="px-4 py-2 bg-cta text-white text-xs font-medium rounded-lg hover:bg-cta-hover transition-colors"
                      >
                        <Check className="w-3 h-3 inline mr-1" />
                        Apply Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-4 border-t border-border-light bg-bg">
          <div>
            <p className="text-xs text-muted">
              {itinerary.items.length} {itinerary.items.length === 1 ? 'activity' : 'activities'} scheduled
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-muted hover:text-text transition-colors"
            >
              Skip for now
            </button>
            <button
              onClick={() => {
                if (onComplete) onComplete();
                onClose();
              }}
              className="px-6 py-2 bg-cta text-white text-sm font-semibold rounded-lg hover:bg-cta-hover transition-colors"
            >
              Continue to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
