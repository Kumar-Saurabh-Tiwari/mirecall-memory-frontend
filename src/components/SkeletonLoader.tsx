'use client';

import { motion } from 'framer-motion';

export default function SkeletonLoader({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white rounded-xl p-6 shadow-sm border border-stone-200"
        >
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-stone-200 rounded-lg animate-pulse" />
            <div className="flex-1 space-y-3">
              <div className="h-4 bg-stone-200 rounded animate-pulse w-3/4" />
              <div className="h-3 bg-stone-200 rounded animate-pulse w-1/2" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
