'use client';

import { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FileText, Image as ImageIcon, Music, AlertCircle, ChevronRight, ImageOff, Sparkles, File, Video } from 'lucide-react';
import { MemoryFile } from '@/lib/types';
import { getCategoryColor, getCategoryLabel } from '@/lib/mock-data';

interface FileCardProps {
  file: MemoryFile;
  onClick: () => void;
}

export default function FileCard({ file, onClick }: FileCardProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth spring animations for hover effects
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  // Get icon and color based on file type
  const getFileTypeInfo = () => {
    switch (file.type) {
      case 'pdf':
        return { 
          icon: FileText, 
          bgGradient: 'from-red-100 via-red-200 to-red-300',
          iconColor: 'text-red-600',
          hoverGradient: 'from-red-200 via-red-300 to-red-400',
          label: 'PDF'
        };
      case 'document':
        return { 
          icon: File, 
          bgGradient: 'from-blue-100 via-blue-200 to-blue-300',
          iconColor: 'text-blue-600',
          hoverGradient: 'from-blue-200 via-blue-300 to-blue-400',
          label: 'Document'
        };
      case 'image':
        return { 
          icon: ImageIcon, 
          bgGradient: 'from-purple-100 via-purple-200 to-purple-300',
          iconColor: 'text-purple-600',
          hoverGradient: 'from-purple-200 via-purple-300 to-purple-400',
          label: 'Image'
        };
      case 'audio':
        return { 
          icon: Music, 
          bgGradient: 'from-green-100 via-green-200 to-green-300',
          iconColor: 'text-green-600',
          hoverGradient: 'from-green-200 via-green-300 to-green-400',
          label: 'Audio'
        };
      case 'video':
        return { 
          icon: Video, 
          bgGradient: 'from-orange-100 via-orange-200 to-orange-300',
          iconColor: 'text-orange-600',
          hoverGradient: 'from-orange-200 via-orange-300 to-orange-400',
          label: 'Video'
        };
      default:
        return { 
          icon: FileText, 
          bgGradient: 'from-stone-100 via-stone-200 to-stone-300',
          iconColor: 'text-stone-600',
          hoverGradient: 'from-stone-200 via-stone-300 to-stone-400',
          label: 'File'
        };
    }
  };

  const fileTypeInfo = getFileTypeInfo();
  const Icon = fileTypeInfo.icon;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        duration: 0.6
      }}
      style={{
        rotateX: rotateX,
        rotateY: rotateY,
        transformStyle: "preserve-3d",
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { type: "spring", stiffness: 400, damping: 25 }
      }}
      whileTap={{ scale: 0.98 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className="relative bg-gradient-to-br from-white via-white to-stone-50/80 backdrop-blur-xl rounded-3xl overflow-hidden cursor-pointer group"
    >
      {/* Animated border gradient */}
      <motion.div 
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(20, 184, 166, 0.4), rgba(16, 185, 129, 0.4), rgba(6, 182, 212, 0.4))",
          padding: "2px",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      
      {/* Animated shine effect */}
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
        initial={{ x: "-100%", y: "-100%" }}
        animate={isHovered ? { x: "100%", y: "100%" } : { x: "-100%", y: "-100%" }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{
          background: "linear-gradient(135deg, transparent 20%, rgba(255,255,255,0.6) 50%, transparent 80%)",
        }}
      />

      {/* Main shadow layer */}
      <div className="absolute -inset-1 bg-gradient-to-br from-teal-200/20 via-emerald-200/20 to-cyan-200/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Consistent horizontal layout for all media types */}
      <div className="relative flex flex-row items-center p-6 space-x-6">
        {/* File Preview/Icon - Consistent size for all types */}
        <motion.div 
          className={`relative w-40 h-40 bg-gradient-to-br ${fileTypeInfo.bgGradient} rounded-3xl flex items-center justify-center flex-shrink-0 group-hover:shadow-2xl overflow-hidden`}
          whileHover={{ scale: 1.05, rotate: 2 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Background glow on hover */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${fileTypeInfo.hoverGradient} opacity-0 group-hover:opacity-60 transition-opacity duration-500`}
          />
          
          {file.preview && !imageError ? (
            <>
              {/* Loading state */}
              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center z-10 bg-gradient-to-br from-stone-50 to-stone-100">
                  <motion.div 
                    className="rounded-full h-10 w-10 border-4 border-teal-500 border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                </div>
              )}
              {/* Preview image */}
              <motion.img 
                src={file.preview} 
                alt={file.name} 
                className={`w-full h-full object-cover rounded-3xl transition-all duration-500 group-hover:scale-105 relative z-0 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                style={{ 
                  transform: "translateZ(20px)",
                }}
              />
            </>
          ) : imageError ? (
            /* Error state - show type-specific placeholder */
            <motion.div
              className="flex flex-col items-center justify-center z-10 space-y-3"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <div className={`p-4 rounded-2xl bg-white/50 backdrop-blur-sm`}>
                <Icon className={`w-12 h-12 ${fileTypeInfo.iconColor} group-hover:scale-110 transition-transform duration-300`} />
              </div>
              <span className={`text-xs font-semibold ${fileTypeInfo.iconColor} uppercase tracking-wider`}>
                {fileTypeInfo.label}
              </span>
            </motion.div>
          ) : (
            /* No preview - show type-specific placeholder */
            <motion.div
              className="flex flex-col items-center justify-center z-10 space-y-3"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className={`p-4 rounded-2xl bg-white/50 backdrop-blur-sm shadow-lg`}>
                <Icon className={`w-16 h-16 ${fileTypeInfo.iconColor} group-hover:scale-110 transition-transform duration-300`} />
              </div>
              <span className={`text-sm font-bold ${fileTypeInfo.iconColor} uppercase tracking-wider`}>
                {fileTypeInfo.label}
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* File Info */}
        <motion.div 
          className="flex-1 min-w-0"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(10px)" }}
        >
          <div className="flex items-start justify-between mb-3">
            <motion.h3 
              className="font-bold text-xl text-stone-900 truncate pr-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-teal-600 group-hover:to-emerald-600 group-hover:bg-clip-text transition-all duration-300"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              {file.name}
            </motion.h3>
            {file.isLooseEnd && (
              <motion.span 
                className="flex items-center text-xs text-amber-700 bg-gradient-to-r from-amber-50 to-amber-100 px-3 py-1.5 rounded-full flex-shrink-0 font-semibold shadow-lg border border-amber-200"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 15 }}
                whileHover={{ scale: 1.05, y: -2 }}
              >
                <AlertCircle className="w-3.5 h-3.5 mr-1" />
                Loose End
              </motion.span>
            )}
          </div>

          {/* File Type & Date */}
          <motion.div 
            className="flex items-center space-x-3 mb-3"
            initial={{ x: -10, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.12 }}
          >
            <span className="text-xs text-stone-500 font-medium uppercase tracking-wider">
              {file.type}
            </span>
            <span className="text-stone-300">•</span>
            <motion.span 
              className="text-sm text-stone-500 font-medium"
              whileHover={{ scale: 1.05 }}
            >
              {new Date(file.uploadedAt).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}
            </motion.span>
          </motion.div>

          {/* Summary */}
          {file.summary && (
            <motion.p 
              className="text-sm text-stone-600 mb-4 line-clamp-2 leading-relaxed"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              {file.summary}
            </motion.p>
          )}

          {/* Bottom Row: Category & Action */}
          <div className="flex items-center justify-between">
            {/* Category Badge */}
            <motion.div 
              className="flex items-center space-x-2"
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.18 }}
            >
              <motion.span 
                className={`inline-flex items-center text-xs px-4 py-2 rounded-full font-semibold shadow-lg border border-white/50 backdrop-blur-sm ${getCategoryColor(file.category)}`}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Sparkles className="w-3 h-3 mr-1.5" />
                {getCategoryLabel(file.category)}
              </motion.span>
            </motion.div>

            {/* Suggested Action */}
            {file.suggestedAction && (
              <motion.button 
                className="inline-flex items-center text-sm font-bold bg-gradient-to-r from-teal-700 to-emerald-700 bg-clip-text text-transparent hover:from-teal-600 hover:to-emerald-600 group/action px-4 py-2 rounded-xl hover:bg-gradient-to-r hover:from-teal-50 hover:to-emerald-50 transition-all duration-300"
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {file.suggestedAction}
                <motion.div
                  animate={isHovered ? { x: [0, 5, 0] } : { x: 0 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ChevronRight className="w-4 h-4 ml-1 text-teal-700" />
                </motion.div>
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
