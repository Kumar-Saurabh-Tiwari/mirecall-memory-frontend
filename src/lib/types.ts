// Core data types for the Memory Assistant app

export type FileCategory = 
  | 'medical' 
  | 'receipt' 
  | 'photo' 
  | 'document' 
  | 'audio' 
  | 'unknown';

export type FileType = 
  | 'pdf' 
  | 'image' 
  | 'audio' 
  | 'video' 
  | 'document';

export type ReminderStatus = 
  | 'active' 
  | 'snoozed' 
  | 'completed' 
  | 'stale';

export interface MemoryFile {
  id: string;
  name: string;
  type: FileType;
  category: FileCategory;
  uploadedAt: Date;
  size: number;
  thumbnail?: string;
  preview?: string;
  isLooseEnd: boolean;
  summary?: string;
  extractedInfo?: {
    dates?: string[];
    names?: string[];
    amounts?: string[];
    locations?: string[];
    [key: string]: any;
  };
  suggestedAction?: string;
}

export interface Reminder {
  id: string;
  fileId: string;
  file: MemoryFile;
  title: string;
  reason: string;
  dueDate?: Date;
  status: ReminderStatus;
  createdAt: Date;
  snoozedUntil?: Date;
}

export interface TimelineEvent {
  id: string;
  date: Date;
  title: string;
  location?: string;
  files: MemoryFile[];
  description?: string;
}

export interface DigestItem {
  category: FileCategory;
  files: MemoryFile[];
  summary: string;
  actionable: boolean;
}
