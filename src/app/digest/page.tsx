'use client';

import { motion } from 'framer-motion';
import { FileText, Image, Music, RotateCcw, CheckCircle, XCircle } from 'lucide-react';
import { mockDigestItems } from '@/lib/mock-data';
import { getCategoryColor, getCategoryLabel } from '@/lib/mock-data';

export default function DigestPage() {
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
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-teal-50/40 to-emerald-50/40">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl" />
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
          <h1 className="text-3xl font-semibold text-stone-900 mb-2">Weekly Digest</h1>
          <p className="text-stone-600">
            A calm summary of your week — {new Date().toLocaleDateString('en-US', { 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </motion.div>

        {/* Digest Categories */}
        <div className="space-y-8">
          {mockDigestItems.map((item, index) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden hover:shadow-xl transition-all"
            >
              {/* Category Header */}
              <div className="p-6 border-b border-stone-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-lg text-sm font-medium ${getCategoryColor(item.category)}`}>
                      {getCategoryLabel(item.category)}
                    </span>
                    <span className="text-stone-600">
                      {item.files.length} {item.files.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  
                  {item.actionable && (
                    <span className="bg-amber-50 text-amber-700 text-xs px-3 py-1 rounded-full">
                      Needs attention
                    </span>
                  )}
                </div>

                {/* Category Summary */}
                <p className="text-stone-700 leading-relaxed">{item.summary}</p>
              </div>

              {/* Files Preview */}
              <div className="p-6 bg-stone-50/50">
                <div className="space-y-3">
                  {item.files.map((file) => {
                    const FileIcon = getFileIcon(file.type);
                    
                    return (
                      <div
                        key={file.id}
                        className="flex items-center space-x-3 bg-white rounded-lg p-3 border border-stone-200"
                      >
                        <div className="w-10 h-10 bg-stone-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          {file.preview ? (
                            <img 
                              src={file.preview} 
                              alt={file.name} 
                              className="w-full h-full object-cover rounded-lg" 
                            />
                          ) : (
                            <FileIcon className="w-5 h-5 text-stone-600" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-stone-900 text-sm truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {new Date(file.uploadedAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bulk Actions */}
              {item.actionable && (
                <div className="p-6 border-t border-stone-200 bg-stone-50/50">
                  <p className="text-sm font-medium text-stone-900 mb-3">Quick Actions</p>
                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:from-teal-700 hover:to-emerald-700 transition-all shadow-sm flex items-center justify-center"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Restart Reminders
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 bg-stone-100 text-stone-700 py-2 px-4 rounded-lg text-sm font-medium hover:bg-stone-200 transition-colors flex items-center justify-center"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mark Done
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-stone-100 text-stone-500 py-2 px-4 rounded-lg text-sm font-medium hover:bg-stone-200 transition-colors flex items-center justify-center"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Dismiss
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-stone-600">
            You're doing great. We're here to help you remember what matters.
          </p>
        </motion.div>
      </div>
      </div>
    </div>
  );
}
