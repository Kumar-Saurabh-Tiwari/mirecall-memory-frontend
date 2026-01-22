'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Check, FileText, Image as ImageIcon, Music, Video, File, Eye } from 'lucide-react';
import { api } from '@/lib/api';

interface UploadButtonProps {
  onUpload?: (files: File[]) => void;
}

type ProcessingStep = 'preview' | 'uploading' | 'detecting' | 'analyzing' | 'extracting' | 'complete';

interface UploadState {
  step: ProcessingStep;
  fileName: string;
  fileType: string;
  detectedCategory: string;
  file?: File;
  previewUrl?: string;
  extractedText?: string;
  mediaUrl?: string;
}

export default function UploadButton({ onUpload }: UploadButtonProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadState, setUploadState] = useState<UploadState | null>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const detectFileType = (file: File): { type: string; category: string; icon: any } => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    const mimeType = file.type;

    if (mimeType.startsWith('image/') || ['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext || '')) {
      return { type: 'Image', category: 'Photo Memory', icon: ImageIcon };
    } else if (mimeType.startsWith('audio/') || ['mp3', 'm4a', 'wav', 'ogg'].includes(ext || '')) {
      return { type: 'Audio', category: 'Voice Note', icon: Music };
    } else if (mimeType.startsWith('video/') || ['mp4', 'mov', 'avi'].includes(ext || '')) {
      return { type: 'Video', category: 'Video Memory', icon: Video };
    } else if (ext === 'pdf') {
      return { type: 'PDF', category: 'Document', icon: FileText };
    } else if (['doc', 'docx', 'txt'].includes(ext || '')) {
      return { type: 'Document', category: 'Document', icon: FileText };
    } else {
      return { type: 'File', category: 'Unknown', icon: File };
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      showPreview(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      showPreview(files[0]);
    }
  };

  const showPreview = (file: File) => {
    const detection = detectFileType(file);
    
    // Create preview URL for supported media types
    let previewUrl: string | undefined;
    if (file.type.startsWith('image/') || file.type.startsWith('video/') || file.type.startsWith('audio/')) {
      previewUrl = URL.createObjectURL(file);
    }

    setUploadState({
      step: 'preview',
      fileName: file.name,
      fileType: detection.type,
      detectedCategory: detection.category,
      file,
      previewUrl,
    });
  };

  const handleConfirmUpload = async () => {
    if (!uploadState?.file) return;

    try {
      const file = uploadState.file;
      const detection = detectFileType(file);
      
      // Step 1: Uploading
      setUploadState(prev => prev ? { ...prev, step: 'uploading' } : null);
      
      // Map detected type to upload type
      const uploadTypeMap: Record<string, 'pdf' | 'image' | 'photo' | 'audio'> = {
        'Image': 'image',
        'PDF': 'pdf',
        'Document': 'pdf',
        'Audio': 'audio',
        'Video': 'image', // Treat as image for now
      };

      const uploadType = uploadTypeMap[detection.type] || 'image';

      // Use the new direct upload method
      const uploadResponse = await api.files.uploadDirect(file, uploadType);

      if (!uploadResponse.success || !uploadResponse.data) {
        throw new Error('Failed to upload file');
      }

      const { fileId, fileUrl, file: fileData } = uploadResponse.data;
      
      // Step 2: Detecting
      setUploadState(prev => prev ? { ...prev, step: 'detecting' } : null);
      await new Promise(resolve => setTimeout(resolve, 800)); // Brief pause for UX
      
      // Step 3: Analyzing
      setUploadState(prev => prev ? { ...prev, step: 'analyzing', mediaUrl: fileUrl } : null);
      await new Promise(resolve => setTimeout(resolve, 800)); // Brief pause for UX

      // File is automatically being processed in the background
      // Extract the text if available from the response
      let extractedText: string | undefined;
      if (fileData && fileData.extractedText) {
        extractedText = fileData.extractedText;
        
        // Show extracting step if text was extracted
        if (extractedText && detection.type === 'Image') {
          setUploadState(prev => prev ? { ...prev, step: 'extracting' } : null);
          await new Promise(resolve => setTimeout(resolve, 1000)); // Brief pause to show the step
        }
      }

      // Step 4: Complete
      setUploadState(prev => prev ? {
        ...prev,
        step: 'complete',
        extractedText,
        mediaUrl: fileUrl,
      } : null);

      onUpload?.([file]);
      
      // Clean up preview URL
      if (uploadState.previewUrl) {
        URL.revokeObjectURL(uploadState.previewUrl);
      }

      // Hide after showing complete
      setTimeout(() => {
        setUploadState(null);
      }, 3000);

    } catch (error) {
      console.error('Upload failed:', error);
      alert('Upload failed. Please try again.');
      setUploadState(null);
    }
  };

  const handleCancelUpload = () => {
    if (uploadState?.previewUrl) {
      URL.revokeObjectURL(uploadState.previewUrl);
    }
    setUploadState(null);
  };

  const getStepInfo = () => {
    if (!uploadState) return null;

    // Get the icon based on file type string
    const getIconForType = (type: string) => {
      switch (type) {
        case 'Image': return ImageIcon;
        case 'Audio': return Music;
        case 'Video': return Video;
        case 'PDF':
        case 'Document': return FileText;
        default: return File;
      }
    };

    const FileIcon = getIconForType(uploadState.fileType);

    switch (uploadState.step) {
      case 'preview':
        return {
          icon: <FileIcon className="w-8 h-8 text-teal-600" />,
          title: 'Preview',
          description: uploadState.fileName,
        };
      case 'uploading':
        return {
          icon: <div className="w-8 h-8 border-2 border-teal-600 border-t-transparent rounded-full animate-spin" />,
          title: 'Uploading...',
          description: uploadState.fileName,
        };
      case 'detecting':
        return {
          icon: <FileIcon className="w-8 h-8 text-teal-600" />,
          title: 'Detecting file type',
          description: `Found: ${uploadState.fileType}`,
        };
      case 'analyzing':
        return {
          icon: <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-lg flex items-center justify-center animate-pulse">
            <FileIcon className="w-5 h-5 text-white" />
          </div>,
          title: 'Analyzing content',
          description: `Category: ${uploadState.detectedCategory}`,
        };
      case 'extracting':
        return {
          icon: <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center animate-pulse">
            <FileText className="w-5 h-5 text-white" />
          </div>,
          title: 'Extracting text',
          description: 'Reading content from image...',
        };
      case 'complete':
        return {
          icon: <div className="w-8 h-8 bg-gradient-to-br from-teal-600 to-emerald-600 rounded-full flex items-center justify-center">
            <Check className="w-5 h-5 text-white" />
          </div>,
          title: 'Saved successfully!',
          description: `Ready in your Inbox`,
        };
    }
  };

  return (
    <>
      {/* Floating Upload Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-40 bg-gradient-to-br from-teal-600 via-teal-600 to-emerald-600 text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all"
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <Upload className="w-6 h-6" />
      </motion.button>

      <input
        id="file-input"
        type="file"
        multiple
        className="hidden"
        onChange={handleFileSelect}
      />

      {/* Drag & Drop Overlay */}
      <AnimatePresence>
        {isDragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className="fixed inset-0 z-50 bg-gradient-to-br from-teal-600/20 via-emerald-600/20 to-teal-600/20 backdrop-blur-md flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="bg-white rounded-3xl p-12 shadow-2xl border-2 border-dashed border-teal-600"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Upload className="w-10 h-10 text-white" />
              </div>
              <p className="text-xl font-semibold text-stone-900">Drop files here</p>
              <p className="text-stone-600 mt-2">We'll detect and understand what they are</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Progress with Steps */}
      <AnimatePresence>
        {uploadState && uploadState.step !== 'preview' && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-24 right-8 z-40 bg-white rounded-2xl p-5 shadow-2xl border border-stone-200 min-w-[320px]"
          >
            <div className="flex items-start space-x-4">
              {getStepInfo()?.icon}
              <div className="flex-1">
                <p className="font-semibold text-stone-900">{getStepInfo()?.title}</p>
                <p className="text-sm text-stone-600 mt-1 truncate">{getStepInfo()?.description}</p>
                
                {/* Progress bar */}
                <div className="mt-3 h-1.5 bg-stone-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ 
                      width: uploadState.step === 'uploading' ? '20%' : 
                             uploadState.step === 'detecting' ? '40%' :
                             uploadState.step === 'analyzing' ? '60%' :
                             uploadState.step === 'extracting' ? '80%' : '100%'
                    }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-teal-500 to-emerald-600 rounded-full"
                  />
                </div>

                {/* Show extracted text if available */}
                {uploadState.extractedText && uploadState.step === 'complete' && (
                  <div className="mt-3 p-3 bg-stone-50 rounded-lg border border-stone-200">
                    <p className="text-xs font-semibold text-stone-700 mb-1">Extracted Text:</p>
                    <p className="text-xs text-stone-600 line-clamp-3">{uploadState.extractedText}</p>
                  </div>
                )}

                {/* Show media URL if available */}
                {uploadState.mediaUrl && uploadState.step === 'complete' && (
                  <div className="mt-2">
                    <p className="text-xs text-stone-500">Media URL saved</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Modal */}
      <AnimatePresence>
        {uploadState && uploadState.step === 'preview' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={handleCancelUpload}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            >
              {/* Header */}
              <div className="p-6 border-b border-stone-200 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-stone-900">Preview & Confirm</h3>
                    <p className="text-sm text-stone-600">Review before uploading</p>
                  </div>
                </div>
                <button
                  onClick={handleCancelUpload}
                  className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-stone-600" />
                </button>
              </div>

              {/* Preview Content */}
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                {/* File Info */}
                <div className="mb-4 p-4 bg-stone-50 rounded-xl border border-stone-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-stone-900 truncate">{uploadState.fileName}</p>
                      <div className="flex items-center space-x-3 mt-2">
                        <span className="text-sm px-2.5 py-1 bg-teal-100 text-teal-700 rounded-lg font-medium">
                          {uploadState.fileType}
                        </span>
                        <span className="text-sm px-2.5 py-1 bg-purple-100 text-purple-700 rounded-lg font-medium">
                          {uploadState.detectedCategory}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Media Preview */}
                {uploadState.previewUrl && (
                  <div className="rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
                    {uploadState.fileType === 'Image' && (
                      <img
                        src={uploadState.previewUrl}
                        alt="Preview"
                        className="w-full h-auto max-h-[400px] object-contain"
                      />
                    )}
                    {uploadState.fileType === 'Video' && (
                      <video
                        src={uploadState.previewUrl}
                        controls
                        className="w-full h-auto max-h-[400px]"
                      />
                    )}
                    {uploadState.fileType === 'Audio' && (
                      <div className="p-8 flex flex-col items-center justify-center space-y-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                          <Music className="w-10 h-10 text-white" />
                        </div>
                        <audio src={uploadState.previewUrl} controls className="w-full" />
                      </div>
                    )}
                  </div>
                )}

                {!uploadState.previewUrl && (
                  <div className="p-12 flex flex-col items-center justify-center bg-stone-50 rounded-xl border-2 border-dashed border-stone-300">
                    {getStepInfo()?.icon}
                    <p className="mt-4 text-stone-600">Preview not available for this file type</p>
                  </div>
                )}

                {/* OCR Notice for Images */}
                {uploadState.fileType === 'Image' && (
                  <div className="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-200">
                    <div className="flex items-start space-x-3">
                      <FileText className="w-5 h-5 text-purple-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-purple-900">Text Extraction</p>
                        <p className="text-xs text-purple-700 mt-1">
                          We'll automatically extract any text from this image during upload.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-6 border-t border-stone-200 flex items-center justify-end space-x-3">
                <button
                  onClick={handleCancelUpload}
                  className="px-5 py-2.5 text-stone-700 hover:bg-stone-100 rounded-xl font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmUpload}
                  className="px-5 py-2.5 bg-gradient-to-br from-teal-600 to-emerald-600 text-white rounded-xl font-medium hover:shadow-lg transition-all"
                >
                  Upload & Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
