'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  FileText, 
  Image, 
  Music, 
  Calendar, 
  Bell, 
  FileDown, 
  Lock,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import ActionSheet from '@/components/ActionSheet';
import { filesApi } from '@/lib/api';
import { getCategoryColor, getCategoryLabel } from '@/lib/mock-data';

export default function FileDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [showActionSheet, setShowActionSheet] = useState(false);
  const [expandedSummary, setExpandedSummary] = useState(false);
  const [file, setFile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  // Fetch the file by ID
  useEffect(() => {
    const fetchFile = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await filesApi.getById(params.id as string);
        if (response.success && response.data) {
          setFile(response.data);
        } else {
          setError('File not found');
        }
      } catch (err) {
        console.error('Error fetching file:', err);
        setError('Failed to load file');
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchFile();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-teal-200 border-t-teal-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-600">Loading file...</p>
        </div>
      </div>
    );
  }

  if (error || !file) {
    return (
      <div className="min-h-screen bg-stone-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-600 mb-4">{error || 'File not found'}</p>
          <button
            onClick={() => router.back()}
            className="text-teal-600 hover:text-teal-700 font-medium"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const getFileIcon = () => {
    switch (file.uploadType) {
      case 'pdf':
        return FileText;
      case 'image':
      case 'photo':
        return Image;
      case 'audio':
        return Music;
      default:
        return FileText;
    }
  };

  const Icon = getFileIcon();

  // Get category from classification or use default
  const category = file.classification?.category || 'general';
  const fileName = file.metadata?.fileName || 'Unnamed File';

  const actions = [
    { icon: Bell, label: 'Set Reminder', description: 'Get notified about this' },
    { icon: Calendar, label: 'Extract Dates', description: 'Find important dates' },
    { icon: FileDown, label: 'Generate Summary', description: 'Create a brief overview' },
    { icon: Lock, label: 'Move to Vault', description: 'Secure this file' },
  ];

  return (
    <div className="min-h-screen pt-16 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-stone-50 via-teal-50/40 to-emerald-50/40">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute top-10 right-10 w-80 h-80 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>
      <div className="relative z-10">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center text-stone-600 hover:text-stone-900 mb-6 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back
        </motion.button>

        {/* File Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/50 mb-6"
        >
          {/* Preview Area */}
          <div className="flex items-center justify-center mb-6">
            {file.previewUrl && !imageError ? (
              <img 
                src={file.previewUrl} 
                alt={fileName} 
                className="max-w-full h-auto rounded-lg shadow-md max-h-96 object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-32 h-32 bg-stone-100 rounded-2xl flex items-center justify-center">
                <Icon className="w-16 h-16 text-stone-400" />
              </div>
            )}
          </div>

          {/* File Name and Metadata */}
          <h1 className="text-2xl font-semibold text-stone-900 mb-4">{fileName}</h1>
          
          <div className="flex items-center space-x-3 mb-6">
            <span className={`text-sm px-3 py-1 rounded-md ${getCategoryColor(category)}`}>
              {getCategoryLabel(category)}
            </span>
            <span className="text-sm text-stone-500">
              Uploaded {new Date(file.createdAt).toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
        </motion.div>

        {/* AI Summary */}
        {file.classification?.summary && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 mb-6"
          >
            <h2 className="text-lg font-semibold text-stone-900 mb-3">AI Summary</h2>
            <p className={`text-stone-700 leading-relaxed ${!expandedSummary && 'line-clamp-3'}`}>
              {file.classification.summary}
            </p>
            <button
              onClick={() => setExpandedSummary(!expandedSummary)}
              className="mt-3 flex items-center text-sm text-teal-700 hover:text-teal-800"
            >
              {expandedSummary ? (
                <>Show less <ChevronUp className="w-4 h-4 ml-1" /></>
              ) : (
                <>Show more <ChevronDown className="w-4 h-4 ml-1" /></>
              )}
            </button>
          </motion.div>
        )}

        {/* Extracted Text */}
        {file.extractedText && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 mb-6"
          >
            <h2 className="text-lg font-semibold text-stone-900 mb-3">Extracted Text</h2>
            <p className="text-stone-700 leading-relaxed whitespace-pre-wrap line-clamp-6">
              {file.extractedText}
            </p>
            {file.ocrConfidence && (
              <p className="mt-2 text-sm text-stone-500">
                Confidence: {(file.ocrConfidence * 100).toFixed(0)}%
              </p>
            )}
          </motion.div>
        )}

        {/* Extracted Information */}
        {file.classification?.entities && Object.keys(file.classification.entities).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 mb-6"
          >
            <h2 className="text-lg font-semibold text-stone-900 mb-4">Key Information</h2>
            <div className="space-y-3">
              {file.classification.entities.dates && file.classification.entities.dates.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-stone-600 mb-1">Dates</p>
                  {file.classification.entities.dates.map((date: string, i: number) => (
                    <p key={i} className="text-stone-900">{date}</p>
                  ))}
                </div>
              )}
              {file.classification.entities.people && file.classification.entities.people.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-stone-600 mb-1">People</p>
                  {file.classification.entities.people.map((name: string, i: number) => (
                    <p key={i} className="text-stone-900">{name}</p>
                  ))}
                </div>
              )}
              {file.classification.entities.organizations && file.classification.entities.organizations.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-stone-600 mb-1">Organizations</p>
                  {file.classification.entities.organizations.map((org: string, i: number) => (
                    <p key={i} className="text-stone-900">{org}</p>
                  ))}
                </div>
              )}
              {file.classification.entities.locations && file.classification.entities.locations.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-stone-600 mb-1">Locations</p>
                  {file.classification.entities.locations.map((location: string, i: number) => (
                    <p key={i} className="text-stone-900">{location}</p>
                  ))}
                </div>
              )}
              {file.classification.entities.amounts && file.classification.entities.amounts.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-stone-600 mb-1">Amounts</p>
                  {file.classification.entities.amounts.map((amount: string, i: number) => (
                    <p key={i} className="text-stone-900 font-semibold">{amount}</p>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Action Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200"
        >
          <h2 className="text-lg font-semibold text-stone-900 mb-4">What would you like to do?</h2>
          <div className="space-y-2">
            {actions.map((action, index) => {
              const ActionIcon = action.icon;
              return (
                <motion.button
                  key={action.label}
                  whileHover={{ x: 4 }}
                  onClick={() => setShowActionSheet(true)}
                  className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-stone-50 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-lg flex items-center justify-center group-hover:from-teal-100 group-hover:to-emerald-100 transition-all">
                      <ActionIcon className="w-5 h-5 text-teal-700" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-stone-900">{action.label}</p>
                      <p className="text-sm text-stone-600">{action.description}</p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Action Sheet */}
      <ActionSheet
        isOpen={showActionSheet}
        onClose={() => setShowActionSheet(false)}
        title="Set Reminder"
      >
        <div className="p-6 space-y-4">
          <p className="text-stone-600">Reminder action would be configured here</p>
          <button className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-3 rounded-xl font-medium hover:from-teal-700 hover:to-emerald-700 transition-all shadow-md hover:shadow-lg">
            Create Reminder
          </button>
        </div>
      </ActionSheet>
      </div>
    </div>
  );
}
