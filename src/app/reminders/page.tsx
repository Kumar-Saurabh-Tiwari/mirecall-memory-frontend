'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Clock, CheckCircle, AlertCircle, FileText, Image, Music, X } from 'lucide-react';
import { mockReminders } from '@/lib/mock-data';
import { ReminderStatus } from '@/lib/types';
import EmptyState from '@/components/EmptyState';

export default function RemindersPage() {
  const [activeTab, setActiveTab] = useState<ReminderStatus>('active');
  
  const tabs: { status: ReminderStatus; label: string }[] = [
    { status: 'active', label: 'Active' },
    { status: 'snoozed', label: 'Snoozed' },
    { status: 'completed', label: 'Completed' },
    { status: 'stale', label: 'Stale' },
  ];

  const filteredReminders = mockReminders.filter(r => r.status === activeTab);

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
      case 'document':
        return FileText;
      case 'image':
        return Image;
      case 'audio':
        return Music;
      default:
        return FileText;
    }
  };

  return (
    <div className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-amber-50/30 to-teal-50/30">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute top-20 left-20 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>
      <div className="relative z-10">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-semibold text-stone-900 mb-2">Reminders</h1>
          <p className="text-stone-600">Things that need your attention</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-8 bg-white rounded-xl p-1 shadow-sm border border-stone-200 w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.status}
              onClick={() => setActiveTab(tab.status)}
              className="relative px-6 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <span className={activeTab === tab.status ? 'text-teal-700' : 'text-stone-600'}>
                {tab.label}
              </span>
              {activeTab === tab.status && (
                <motion.div
                  layoutId="activeReminderTab"
                  className="absolute inset-0 bg-teal-50 rounded-lg -z-10"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Reminders List */}
        {filteredReminders.length > 0 ? (
          <div className="space-y-4">
            {filteredReminders.map((reminder, index) => {
              const FileIcon = getFileIcon(reminder.file.type);
              
              return (
                <motion.div
                  key={reminder.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg border border-white/50 overflow-hidden hover:shadow-xl transition-all"
                >
                  {/* Reminder Content */}
                  <div className="p-6">
                    <div className="flex items-start space-x-4">
                      {/* File Preview */}
                      <div className="w-12 h-12 bg-stone-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        {reminder.file.preview ? (
                          <img 
                            src={reminder.file.preview} 
                            alt={reminder.file.name} 
                            className="w-full h-full object-cover rounded-lg" 
                          />
                        ) : (
                          <FileIcon className="w-6 h-6 text-stone-600" />
                        )}
                      </div>

                      {/* Reminder Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-stone-900 mb-1">{reminder.title}</h3>
                        <p className="text-sm text-stone-600 mb-2">{reminder.reason}</p>
                        
                        {/* File Name */}
                        <p className="text-xs text-stone-500 truncate">
                          From: {reminder.file.name}
                        </p>

                        {/* Due Date */}
                        {reminder.dueDate && (
                          <div className="flex items-center mt-2 text-sm">
                            <Clock className="w-4 h-4 mr-1 text-amber-600" />
                            <span className="text-amber-700">
                              Due {new Date(reminder.dueDate).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        )}

                        {/* Snoozed Until */}
                        {reminder.snoozedUntil && (
                          <div className="flex items-center mt-2 text-sm">
                            <Clock className="w-4 h-4 mr-1 text-blue-600" />
                            <span className="text-blue-700">
                              Snoozed until {new Date(reminder.snoozedUntil).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-stone-200">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-teal-700 hover:to-emerald-700 transition-all shadow-sm"
                      >
                        <CheckCircle className="w-4 h-4 inline mr-1" />
                        Done
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-stone-100 text-stone-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-stone-200 transition-colors"
                      >
                        <Clock className="w-4 h-4 inline mr-1" />
                        Snooze
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-stone-100 text-stone-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-stone-200 transition-colors"
                      >
                        Help
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-stone-100 text-stone-500 py-2 px-3 rounded-lg hover:bg-stone-200 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <EmptyState
            icon={Bell}
            title={`No ${activeTab} reminders`}
            description={
              activeTab === 'active' 
                ? "You're all caught up! New reminders will appear here."
                : `No ${activeTab} reminders at the moment.`
            }
          />
        )}
      </div>
      </div>
    </div>
  );
}
