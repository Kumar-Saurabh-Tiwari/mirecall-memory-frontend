/**
 * Example: Inbox Page with API Integration
 */

'use client';

import { useFiles, useFileUpload } from '@/lib/hooks';
import { api } from '@/lib/api';
import FileCard from '@/components/FileCard';
import UploadButton from '@/components/UploadButton';
import SkeletonLoader from '@/components/SkeletonLoader';
import EmptyState from '@/components/EmptyState';

export default function InboxExample() {
  const { files, loading, error, refetch } = useFiles({ limit: 20 });
  const { upload, uploading, progress } = useFileUpload();

  const handleUpload = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    try {
      // Determine upload type
      let uploadType: 'pdf' | 'image' | 'photo' | 'audio' = 'image';
      if (file.type === 'application/pdf') uploadType = 'pdf';
      else if (file.type.startsWith('audio/')) uploadType = 'audio';
      
      await upload(file, uploadType);
      refetch();
    } catch (err) {
      console.error('Upload failed:', err);
    }
  };

  const handleDelete = async (fileId: string) => {
    if (confirm('Are you sure you want to delete this file?')) {
      await api.files.delete(fileId);
      refetch();
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-6">Inbox</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <SkeletonLoader key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">Failed to load files: {error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Inbox</h1>
        <UploadButton onUpload={handleUpload} />
      </div>

      {/* Upload Progress */}
      {uploading && (
        <div className="mb-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium">Uploading...</span>
            <span className="text-sm font-medium">{progress}%</span>
          </div>
          <div className="w-full bg-blue-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Files Grid */}
      {!files || files.length === 0 ? (
        <div className="text-center py-12">
          <div className="mb-6">
            <div className="text-6xl mb-4">📁</div>
            <h3 className="text-lg font-semibold text-stone-900 mb-2">No files yet</h3>
            <p className="text-stone-600 mb-4">Upload your first file to get started</p>
          </div>
          <UploadButton onUpload={handleUpload} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {files.map((file: any) => (
            <FileCard
              key={file._id}
              file={file}
              onClick={() => console.log('File clicked:', file._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
