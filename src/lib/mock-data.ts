// Mock data for the Memory Assistant app

import { MemoryFile, Reminder, TimelineEvent, DigestItem, FileCategory } from './types';

// Mock Files
export const mockFiles: MemoryFile[] = [
  {
    id: '1',
    name: 'Health Insurance Card.pdf',
    type: 'pdf',
    category: 'medical',
    uploadedAt: new Date('2026-01-20'),
    size: 245000,
    thumbnail: '/placeholders/pdf.svg',
    isLooseEnd: true,
    summary: 'Health insurance card with policy details and contact information.',
    extractedInfo: {
      names: ['John Doe'],
      dates: ['Valid until: Dec 31, 2026'],
      amounts: ['Policy #: 123456789'],
    },
    suggestedAction: 'Add to Vault for safekeeping',
  },
  {
    id: '2',
    name: 'Coffee Receipt.jpg',
    type: 'image',
    category: 'receipt',
    uploadedAt: new Date('2026-01-21'),
    size: 180000,
    thumbnail: '/placeholders/receipt.svg',
    isLooseEnd: true,
    summary: 'Receipt from Starbucks for $12.45',
    extractedInfo: {
      amounts: ['$12.45'],
      dates: ['Jan 21, 2026'],
      locations: ['Starbucks, Main St'],
    },
    suggestedAction: 'Extract for expense tracking',
  },
  {
    id: '3',
    name: 'Birthday Party 2026.jpg',
    type: 'image',
    category: 'photo',
    uploadedAt: new Date('2026-01-15'),
    size: 3200000,
    preview: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800',
    isLooseEnd: false,
    summary: 'Birthday celebration with family and friends',
    extractedInfo: {
      dates: ['January 15, 2026'],
      locations: ['Home'],
    },
  },
  {
    id: '4',
    name: 'Doctor Appointment Notes.pdf',
    type: 'pdf',
    category: 'medical',
    uploadedAt: new Date('2026-01-18'),
    size: 156000,
    thumbnail: '/placeholders/pdf.svg',
    isLooseEnd: true,
    summary: 'Follow-up appointment notes with medication changes',
    extractedInfo: {
      dates: ['Next appointment: Feb 15, 2026'],
      names: ['Dr. Sarah Johnson'],
    },
    suggestedAction: 'Set reminder for next appointment',
  },
  {
    id: '5',
    name: 'Voice Note - Grocery Ideas.m4a',
    type: 'audio',
    category: 'audio',
    uploadedAt: new Date('2026-01-22'),
    size: 890000,
    thumbnail: '/placeholders/audio.svg',
    isLooseEnd: true,
    summary: 'Quick voice memo about grocery shopping ideas and meal planning',
    suggestedAction: 'Generate summary',
  },
];

// Mock Reminders
export const mockReminders: Reminder[] = [
  {
    id: 'r1',
    fileId: '4',
    file: mockFiles[3],
    title: 'Doctor Appointment Follow-up',
    reason: 'You have a follow-up appointment scheduled',
    dueDate: new Date('2026-02-15'),
    status: 'active',
    createdAt: new Date('2026-01-18'),
  },
  {
    id: 'r2',
    fileId: '1',
    file: mockFiles[0],
    title: 'Review Health Insurance',
    reason: 'Insurance card uploaded - consider adding to vault',
    dueDate: new Date('2026-01-25'),
    status: 'active',
    createdAt: new Date('2026-01-20'),
  },
  {
    id: 'r3',
    fileId: '2',
    file: mockFiles[1],
    title: 'Log Coffee Expense',
    reason: 'Receipt waiting to be categorized',
    status: 'snoozed',
    createdAt: new Date('2026-01-21'),
    snoozedUntil: new Date('2026-01-24'),
  },
];

// Mock Timeline Events
export const mockTimelineEvents: TimelineEvent[] = [
  {
    id: 't1',
    date: new Date('2026-01-15'),
    title: 'Birthday Celebration',
    location: 'Home',
    files: [mockFiles[2]],
    description: 'Family birthday party with cake and decorations',
  },
  {
    id: 't2',
    date: new Date('2026-01-10'),
    title: 'Weekend Getaway',
    location: 'Lake Tahoe',
    files: [
      {
        ...mockFiles[2],
        id: 'p1',
        preview: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      },
      {
        ...mockFiles[2],
        id: 'p2',
        preview: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
      },
    ],
  },
];

// Mock Digest Items
export const mockDigestItems: DigestItem[] = [
  {
    category: 'medical',
    files: [mockFiles[0], mockFiles[3]],
    summary: 'You uploaded 2 medical documents this week, including insurance info and appointment notes.',
    actionable: true,
  },
  {
    category: 'receipt',
    files: [mockFiles[1]],
    summary: '1 receipt uploaded totaling $12.45 in expenses.',
    actionable: true,
  },
  {
    category: 'photo',
    files: [mockFiles[2]],
    summary: 'Beautiful memories from your birthday celebration.',
    actionable: false,
  },
];

// Helper to get category label
export const getCategoryLabel = (category: FileCategory): string => {
  const labels: Record<FileCategory, string> = {
    medical: 'Medical',
    receipt: 'Receipt',
    photo: 'Photo',
    document: 'Document',
    audio: 'Audio',
    unknown: 'Unknown',
  };
  return labels[category];
};

// Helper to get category color
export const getCategoryColor = (category: FileCategory): string => {
  const colors: Record<FileCategory, string> = {
    medical: 'text-blue-600 bg-blue-50',
    receipt: 'text-green-600 bg-green-50',
    photo: 'text-purple-600 bg-purple-50',
    document: 'text-gray-600 bg-gray-50',
    audio: 'text-orange-600 bg-orange-50',
    unknown: 'text-gray-600 bg-gray-50',
  };
  return colors[category];
};
