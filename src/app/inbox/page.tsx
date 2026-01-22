'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Inbox as InboxIcon } from 'lucide-react';
import FileCard from '@/components/FileCard';
import EmptyState from '@/components/EmptyState';
import UploadButton from '@/components/UploadButton';
import SkeletonLoader from '@/components/SkeletonLoader';
import { api } from '@/lib/api';
import { MemoryFile } from '@/lib/types';

export default function InboxPage() {
  const router = useRouter();
  const [files, setFiles] = useState<MemoryFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch files on component mount
  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await api.files.getAll({
        page: 1,
        limit: 50,
        processingStatus: 'completed'
      });

      if (response.success && response.data) {
        // Transform backend data to frontend format
        const filesData = Array.isArray(response.data) ? response.data : [];
        const transformedFiles: MemoryFile[] = filesData.map((file: any) => ({
          id: file._id,
          name: file.metadata?.fileName || 'Untitled',
          type: mapUploadTypeToFileType(file.uploadType),
          category: 'unknown', // Will be set by classification
          uploadedAt: new Date(file.createdAt),
          size: file.metadata?.fileSize || 0,
          thumbnail: file.previewUrl || file.originalFileUrl,
          preview: file.previewUrl || file.originalFileUrl,
          isLooseEnd: false,
          summary: file.extractedText ? file.extractedText.substring(0, 200) : undefined,
          extractedInfo: file.extractedText ? { text: file.extractedText } : undefined,
        }));
        
        setFiles(transformedFiles);
      }
    } catch (err) {
      console.error('Failed to fetch files:', err);
      setError('Failed to load files. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const mapUploadTypeToFileType = (uploadType: string): any => {
    const typeMap: Record<string, any> = {
      'image': 'image',
      'photo': 'image',
      'pdf': 'pdf',
      'audio': 'audio',
      'video': 'video',
      'document': 'document'
    };
    return typeMap[uploadType] || 'document';
  };

  const handleFileClick = (fileId: string) => {
    router.push(`/file/${fileId}`);
  };

  const handleUpload = (uploadedFiles: File[]) => {
    console.log('Files uploaded:', uploadedFiles);
    // Refresh the file list after upload
    setTimeout(() => {
      fetchFiles();
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-teal-50/50 to-emerald-50/50">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-gradient-to-br from-teal-300 to-teal-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-gradient-to-br from-emerald-300 to-emerald-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-br from-cyan-200 to-teal-200 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-stone-900 via-teal-800 to-emerald-800 bg-clip-text text-transparent mb-3">
            Inbox
          </h1>
          <p className="text-lg text-stone-600 font-medium">Recent uploads and smart understanding</p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <SkeletonLoader key={i} />
            ))}
          </div>
        )}

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 bg-gradient-to-br from-red-50 to-red-100/50 border-2 border-red-200 rounded-2xl shadow-lg"
          >
            <p className="text-red-700 font-medium mb-3">{error}</p>
            <button
              onClick={fetchFiles}
              className="px-4 py-2 text-sm text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 font-semibold rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* File List */}
        {!loading && !error && files.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {files.map((file, index) => (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, type: "spring", stiffness: 100 }}
              >
                <FileCard file={file} onClick={() => handleFileClick(file.id)} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && files.length === 0 && (
          <EmptyState
            icon={InboxIcon}
            title="No files yet"
            description="Drop anything here - photos, documents, receipts, or voice notes. We'll understand what they are."
          />
        )}

        {/* Upload Button */}
        <UploadButton onUpload={handleUpload} />
      </div>
    </div>
  );
}
