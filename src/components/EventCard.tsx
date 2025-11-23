import React from 'react';
import { Calendar, MapPin, Clock, Ticket, Star, Share2, Users, CheckCircle, Zap } from 'lucide-react';
import type { Event } from '../types/events';

interface EventCardProps {
  event: Event;
  nowTime: number;
  isRegistered: boolean;
  onRegister: () => void;
}

function CountdownDisplay({ date, nowTime }: { date: string; nowTime: number }) {
  const target = new Date(date + 'T00:00:00').getTime();
  const diff = target - nowTime;

  if (diff <= 0) {
    return <span className="text-sm text-rose-400 font-semibold">Happening now</span>;
  }

  const totalSeconds = Math.max(0, Math.floor(diff / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);

  return (
    <span className="text-rose-400 text-sm font-semibold">
      {days}d {String(hours).padStart(2, '0')}h
    </span>
  );
}

export default function EventCard({
  event,
  nowTime,
  isRegistered,
  onRegister,
}: EventCardProps) {
  const attendancePercentage = Math.round((event.attendees_count / event.capacity) * 100);
  const spotsLeft = Math.max(0, event.capacity - event.attendees_count);

  return (
    <div className="glass-effect rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      {/* Image Section */}
      <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-black overflow-hidden group">
        <img
          src={event.image_url}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Overlay with capacity info */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
          <div className="text-white">
            <p className="text-xs font-medium text-gray-300 mb-1">Spots Available</p>
            <p className="text-lg font-bold">{spotsLeft} / {event.capacity}</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur flex items-center justify-center">
            <Users className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Event Status Badge */}
        {event.is_livestream && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full animate-pulse flex items-center space-x-1">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            <span>LIVE</span>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-purple-500/80 backdrop-blur text-white text-xs font-bold rounded-full capitalize">
            {event.category}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-300">Attendees</span>
            <span className="text-xs text-white font-semibold">
              {attendancePercentage}% full
            </span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-purple-600 transition-all duration-300"
              style={{ width: `${Math.min(100, attendancePercentage)}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title and Rating */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 hover:text-rose-400 transition-colors">
            {event.title}
          </h3>
          <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-white font-semibold">{event.rating.toFixed(1)}</span>
            </div>
            <span className="text-gray-400">({event.reviews_count} reviews)</span>
          </div>
        </div>

        {/* Organizer */}
        <div className="flex items-center space-x-2 mb-3 text-sm">
          <img
            src={event.organizer_avatar}
            alt={event.organizer_name}
            className="w-6 h-6 rounded-full border border-gray-700"
          />
          <span className="text-gray-300">{event.organizer_name}</span>
        </div>

        {/* Event Details */}
        <div className="space-y-2 mb-4 text-sm text-gray-300 flex-1">
          <div className="flex items-start space-x-2">
            <Calendar className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            <span>
              {new Date(event.date).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
          <div className="flex items-start space-x-2">
            <Clock className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-start space-x-2">
            <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            <span className="truncate">{event.location}</span>
          </div>
        </div>

        {/* Features */}
        {event.features && event.features.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1">
            {event.features.slice(0, 2).map((feature, idx) => (
              <span key={idx} className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded">
                {feature}
              </span>
            ))}
            {event.features.length > 2 && (
              <span className="px-2 py-1 bg-blue-500/20 text-blue-300 text-xs rounded">
                +{event.features.length - 2}
              </span>
            )}
          </div>
        )}

        {/* Countdown */}
        <div className="mb-4 p-3 bg-white/5 rounded-lg flex items-center justify-between">
          <span className="text-xs text-gray-400">Starts in</span>
          <CountdownDisplay date={event.date} nowTime={nowTime} />
        </div>

        {/* Price and Actions */}
        <div className="border-t border-white/10 pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              {event.price > 0 ? (
                <div className="text-sm text-gray-400 mb-1">Ticket Price</div>
              ) : (
                <div className="text-sm text-green-400 font-medium mb-1">FREE</div>
              )}
              {event.price > 0 && (
                <div className="text-lg font-bold text-white">UGX {event.price.toLocaleString()}</div>
              )}
            </div>
            <button className="p-2 glass-effect text-gray-400 hover:text-white rounded-lg transition-all">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {isRegistered ? (
            <button
              onClick={onRegister}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-all flex items-center justify-center space-x-2"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Registered</span>
            </button>
          ) : (
            <button
              onClick={onRegister}
              className="w-full py-3 bg-gradient-to-r from-rose-500 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
            >
              <Ticket className="w-5 h-5" />
              <span>{event.price > 0 ? 'Get Ticket' : 'Register Now'}</span>
            </button>
          )}

          {spotsLeft <= 5 && spotsLeft > 0 && (
            <div className="p-2 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-center space-x-2 text-xs text-yellow-400">
              <Zap className="w-3 h-3" />
              <span>Only {spotsLeft} spot{spotsLeft !== 1 ? 's' : ''} left!</span>
            </div>
          )}

          {spotsLeft === 0 && (
            <div className="p-2 bg-red-500/10 border border-red-500/30 rounded-lg text-center text-xs text-red-400 font-medium">
              Event Full
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
