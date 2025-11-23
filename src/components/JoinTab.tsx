import React, { useState, useEffect } from 'react';
import { Search, Filter, Calendar, MapPin, Users, Star, Share2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import EventCard from './EventCard';
import type { Event } from '../types/events';

interface JoinTabProps {
  searchQuery: string;
  selectedCategory: string;
  onSearchChange: (query: string) => void;
  onCategoryChange: (category: string) => void;
}

const mockUpcomingEvents: Event[] = [
  {
    id: 'event-1',
    title: 'The Advertising Summit 2025',
    description: 'A momentous occasion of advertising insights, creative strategies, and networking with industry leaders.',
    category: 'business',
    date: '2025-11-15',
    time: '10:00 AM - 6:00 PM EAT',
    location: 'Virtual Event',
    organizer_id: 'org-1',
    organizer_name: 'Creative Arts Institute',
    organizer_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cai',
    image_url: 'https://images.pexels.com/photos/7974/pexels-photo-7974.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 380000,
    currency: 'UGX',
    capacity: 200,
    attendees_count: 87,
    rating: 4.8,
    reviews_count: 156,
    features: ['Live Sessions', 'Networking', 'Certificates', 'Recordings'],
    speakers: ['Sarah Johnson', 'Mike Chen', 'Emma Wilson'],
    status: 'upcoming',
    is_livestream: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'event-2',
    title: 'Talent Show Uganda 2025',
    description: 'Showcase your talent and compete for amazing prizes. Open to all creative professionals and enthusiasts.',
    category: 'social',
    date: '2025-11-20',
    time: '7:00 PM - 10:00 PM EAT',
    location: 'Kampala, Uganda',
    organizer_id: 'org-2',
    organizer_name: 'Creative Collective',
    organizer_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=creative',
    image_url: 'https://images.pexels.com/photos/8728618/pexels-photo-8728618.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 95000,
    currency: 'UGX',
    capacity: 500,
    attendees_count: 234,
    rating: 4.9,
    reviews_count: 203,
    features: ['Live Judging', 'Prizes', 'Networking', 'Media Coverage'],
    speakers: ['Celebrity Judges Panel'],
    status: 'upcoming',
    is_livestream: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'event-3',
    title: "The Patrons' Forum",
    description: 'Recognition for Patrons contributions to the flourishing Arts and culture in Uganda.',
    category: 'networking',
    date: '2025-11-25',
    time: '6:00 PM - 9:00 PM EAT',
    location: 'Serena Hotel, Kampala',
    organizer_id: 'org-3',
    organizer_name: 'The Patrons',
    organizer_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=patrons',
    image_url: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 285000,
    currency: 'UGX',
    capacity: 300,
    attendees_count: 145,
    rating: 4.7,
    reviews_count: 98,
    features: ['Networking', 'Panel Discussion', 'Cocktails', 'Business Cards'],
    speakers: ['Dr. Maria Rodriguez', 'Jedi Martinez'],
    status: 'upcoming',
    is_livestream: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'event-4',
    title: 'Digital Marketing Masterclass',
    description: 'Learn cutting-edge digital marketing strategies from industry experts. Perfect for entrepreneurs and marketers.',
    category: 'workshop',
    date: '2025-10-28',
    time: '2:00 PM - 5:00 PM EAT',
    location: 'Virtual Event',
    organizer_id: 'org-1',
    organizer_name: 'Creative Arts Institute',
    organizer_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=cai',
    image_url: 'https://images.pexels.com/photos/6285080/pexels-photo-6285080.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 150000,
    currency: 'UGX',
    capacity: 100,
    attendees_count: 67,
    rating: 4.9,
    reviews_count: 127,
    features: ['Interactive Sessions', 'Case Studies', 'Q&A', 'Certificate'],
    speakers: ['Ruby Nesda', 'Maya Chen'],
    status: 'upcoming',
    is_livestream: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'event-5',
    title: 'Photography Workshop',
    description: 'Master the art of photography with professional photographers. Learn composition, lighting, and editing.',
    category: 'workshop',
    date: '2025-12-05',
    time: '9:00 AM - 3:00 PM EAT',
    location: 'Kampala, Uganda',
    organizer_id: 'org-4',
    organizer_name: 'LightUp Studios',
    organizer_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lightup',
    image_url: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 200000,
    currency: 'UGX',
    capacity: 50,
    attendees_count: 32,
    rating: 4.8,
    reviews_count: 89,
    features: ['Hands-on Training', 'Equipment Provided', 'Portfolio Review', 'Networking'],
    speakers: ['Alex Rodriguez', 'Sophie Martin'],
    status: 'upcoming',
    is_livestream: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'event-6',
    title: 'StartUp Pitch Night',
    description: 'Watch innovative startups pitch their ideas to investors. Network with founders and investors.',
    category: 'business',
    date: '2025-11-30',
    time: '6:00 PM - 9:00 PM EAT',
    location: 'Hub Kampala',
    organizer_id: 'org-5',
    organizer_name: 'Startup Uganda',
    organizer_avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=startup',
    image_url: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800',
    price: 50000,
    currency: 'UGX',
    capacity: 200,
    attendees_count: 156,
    rating: 4.7,
    reviews_count: 72,
    features: ['Pitch Presentations', 'Investor Meetups', 'Networking', 'Refreshments'],
    speakers: ['Investor Panel'],
    status: 'upcoming',
    is_livestream: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export default function JoinTab({
  searchQuery,
  selectedCategory,
  onSearchChange,
  onCategoryChange,
}: JoinTabProps) {
  const { user } = useAuth();
  const [nowTime, setNowTime] = useState(Date.now());
  const [registeredEvents, setRegisteredEvents] = useState<Set<string>>(new Set());

  const categories = ['all', 'social', 'networking', 'business', 'workshop', 'conference'];

  useEffect(() => {
    const interval = setInterval(() => setNowTime(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredEvents = mockUpcomingEvents.filter((event) => {
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch && event.status === 'upcoming';
  });

  const handleRegister = (eventId: string) => {
    if (!user) {
      alert('Please sign in to register for events.');
      return;
    }
    setRegisteredEvents((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) {
        next.delete(eventId);
        alert('Registration cancelled');
      } else {
        next.add(eventId);
        alert('Successfully registered for this event!');
      }
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="glass-effect p-6 rounded-2xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
            <input
              type="text"
              placeholder="Search events by name, organizer, location..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-3 glass-effect rounded-xl border border-white/20 text-white placeholder-gray-400 focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all text-sm md:text-base"
            />
          </div>

          <div className="flex items-center space-x-2 md:space-x-4">
            <Filter className="text-gray-400 w-5 h-5 hidden md:block" />
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="px-4 py-3 glass-effect rounded-xl border border-white/20 text-white bg-transparent focus:ring-2 focus:ring-rose-400 focus:border-transparent transition-all text-sm md:text-base"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-gray-800">
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex space-x-2 overflow-x-auto mt-4 pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all text-sm ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-rose-500 to-purple-600 text-white'
                  : 'glass-effect text-gray-300 hover:text-white'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filteredEvents.length > 0 ? (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-gray-400">
              <Calendar className="w-5 h-5" />
              <span className="text-sm md:text-base">
                {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
              </span>
            </div>
            {registeredEvents.size > 0 && (
              <div className="text-sm text-rose-400 font-medium">
                You're registered for {registeredEvents.size} event{registeredEvents.size !== 1 ? 's' : ''}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                nowTime={nowTime}
                isRegistered={registeredEvents.has(event.id)}
                onRegister={() => handleRegister(event.id)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-16 glass-effect rounded-2xl">
          <Calendar className="w-16 h-16 text-gray-500 mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold text-white mb-2">No events found</h3>
          <p className="text-gray-400 mb-6">Try adjusting your search criteria or check back later for new events.</p>
          <button
            onClick={() => {
              onSearchChange('');
              onCategoryChange('all');
            }}
            className="px-6 py-2 bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-all inline-block text-sm md:text-base"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
