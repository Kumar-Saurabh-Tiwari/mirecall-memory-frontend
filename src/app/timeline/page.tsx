'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar as CalendarIcon } from 'lucide-react';
import { mockTimelineEvents } from '@/lib/mock-data';
import EmptyState from '@/components/EmptyState';

export default function TimelinePage() {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  const toggleEvent = (eventId: string) => {
    setExpandedEvent(expandedEvent === eventId ? null : eventId);
  };

  return (
    <div className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-purple-50/30 to-teal-50/30">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>
      <div className="relative z-10">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl font-semibold text-stone-900 mb-2">Timeline</h1>
          <p className="text-stone-600">Your photo memories, organized by moments</p>
        </motion.div>

        {/* Timeline */}
        {mockTimelineEvents.length > 0 ? (
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-stone-200" />

            {/* Events */}
            <div className="space-y-12">
              {mockTimelineEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative pl-20"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-6 w-5 h-5 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-full border-4 border-stone-50 shadow-md" />

                  {/* Event Card */}
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden hover:shadow-xl transition-all">
                    {/* Event Header */}
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-semibold text-stone-900 mb-2">
                            {event.title}
                          </h3>
                          <div className="flex items-center space-x-4 text-sm text-stone-600">
                            <span className="flex items-center">
                              <CalendarIcon className="w-4 h-4 mr-1" />
                              {new Date(event.date).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                            {event.location && (
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {event.location}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="bg-stone-100 text-stone-700 text-xs px-3 py-1 rounded-full">
                          {event.files.length} {event.files.length === 1 ? 'photo' : 'photos'}
                        </span>
                      </div>

                      {event.description && (
                        <p className="text-stone-600 mb-4">{event.description}</p>
                      )}
                    </div>

                    {/* Photo Grid */}
                    <div 
                      className={`grid gap-1 cursor-pointer ${
                        event.files.length === 1 
                          ? 'grid-cols-1' 
                          : event.files.length === 2 
                          ? 'grid-cols-2' 
                          : 'grid-cols-3'
                      }`}
                      onClick={() => toggleEvent(event.id)}
                      onMouseEnter={() => setExpandedEvent(event.id)}
                      onMouseLeave={() => setExpandedEvent(null)}
                    >
                      {event.files.slice(0, expandedEvent === event.id ? event.files.length : 4).map((file) => (
                        <motion.div
                          key={file.id}
                          whileHover={{ scale: 1.05 }}
                          className="relative aspect-square overflow-hidden"
                        >
                          {file.preview && (
                            <img
                              src={file.preview}
                              alt={file.name}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </motion.div>
                      ))}
                      
                      {/* Show More Overlay */}
                      {!expandedEvent && event.files.length > 4 && (
                        <div className="relative aspect-square bg-stone-900/50 flex items-center justify-center">
                          <span className="text-white text-2xl font-semibold">
                            +{event.files.length - 4}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ) : (
          <EmptyState
            icon={CalendarIcon}
            title="No timeline events yet"
            description="Your photo memories will appear here, organized by date and location."
          />
        )}
      </div>
      </div>
    </div>
  );
}
