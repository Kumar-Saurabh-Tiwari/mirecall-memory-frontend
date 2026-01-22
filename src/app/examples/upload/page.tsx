/**
 * Example: File Upload Component with API Integration
 * 
 * This demonstrates the complete upload flow using the refactored backend.
 */

'use client';

import { useState } from 'react';
import { useFileUpload } from '@/lib/hooks';
import { api } from '@/lib/api';

export default function FileUploadExample() {
  const { upload, uploading, progress, error } = useFileUpload();
  const [result, setResult] = useState<any>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      // Determine upload type
      let uploadType: 'pdf' | 'image' | 'photo' | 'audio' = 'image';
      if (file.type === 'application/pdf') uploadType = 'pdf';
      else if (file.type.startsWith('audio/')) uploadType = 'audio';
      else if (file.type.startsWith('image/')) uploadType = 'image';

      // Upload and process
      const fileId = await upload(file, uploadType);

      // Get classification
      const classification = await api.classification.getByFileId(fileId);

      // Get reminder suggestion
      const suggestion = await api.reminders.getSuggestion(fileId);

      setResult({
        fileId,
        classification: classification.data,
        suggestion: suggestion.data,
      });
    } catch (err) {
      console.error('Upload failed:', err);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Upload File</h1>

      {/* Upload Input */}
      <div className="mb-6">
        <label className="block mb-2 text-sm font-medium">
          Select File
        </label>
        <input
          type="file"
          onChange={handleFileSelect}
          disabled={uploading}
          accept=".pdf,.jpg,.jpeg,.png,.mp3,.wav"
          className="block w-full text-sm border rounded-lg cursor-pointer"
        />
      </div>

      {/* Progress */}
      {uploading && (
        <div className="mb-6">
          <div className="flex justify-between mb-1">
            <span className="text-sm font-medium">Processing...</span>
            <span className="text-sm font-medium">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {progress < 25 && 'Creating upload URL...'}
            {progress >= 25 && progress < 50 && 'Uploading to S3...'}
            {progress >= 50 && progress < 75 && 'Extracting text...'}
            {progress >= 75 && 'Classifying document...'}
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 text-sm">{error.message}</p>
        </div>
      )}

      {/* Results */}
      {result && (
        <div className="space-y-6">
          {/* Classification */}
          <div className="bg-white border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">Classification</h2>
            <dl className="space-y-2">
              <div>
                <dt className="text-sm font-medium text-gray-500">Category</dt>
                <dd className="mt-1 text-sm text-gray-900 capitalize">
                  {result.classification.categoryType}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Summary</dt>
                <dd className="mt-1 text-sm text-gray-900">
                  {result.classification.summaryShort}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Confidence</dt>
                <dd className="mt-1">
                  <div className="flex items-center">
                    <div className="flex-1 bg-gray-200 rounded-full h-2 mr-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${result.classification.confidence * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-900">
                      {Math.round(result.classification.confidence * 100)}%
                    </span>
                  </div>
                </dd>
              </div>
              {result.classification.looseEnd && (
                <div>
                  <dt className="text-sm font-medium text-gray-500">Loose End</dt>
                  <dd className="mt-1 text-sm text-amber-700">
                    ⚠️ {result.classification.looseEndReason}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Reminder Suggestion */}
          {result.suggestion.suggested && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4">Reminder Suggested</h2>
              <p className="text-sm text-gray-700 mb-4">
                {result.suggestion.title}
              </p>
              <p className="text-xs text-gray-500 mb-4">
                {result.suggestion.reason}
              </p>
              <button
                onClick={async () => {
                  await api.reminders.create({
                    fileId: result.fileId,
                    triggerType: result.suggestion.triggerType,
                    triggerValue: result.suggestion.triggerValue,
                    title: result.suggestion.title,
                    description: result.suggestion.description,
                  });
                  alert('Reminder created!');
                }}
                className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
              >
                Create Reminder
              </button>
            </div>
          )}

          {/* Key Fields */}
          {Object.keys(result.classification.keyFields).length > 0 && (
            <div className="bg-gray-50 border rounded-lg p-6">
              <h2 className="text-lg font-semibold mb-4">Key Information</h2>
              <dl className="space-y-2">
                {Object.entries(result.classification.keyFields).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-sm font-medium text-gray-500 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
