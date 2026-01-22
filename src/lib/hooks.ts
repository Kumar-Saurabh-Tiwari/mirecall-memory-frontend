/**
 * React hooks for API calls
 * 
 * Usage:
 * import { useFiles, useClassification, useReminders } from '@/lib/hooks';
 * 
 * const { files, loading, error, refetch } = useFiles();
 */

'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from './api';

/**
 * Generic hook for API calls
 */
function useApi<T>(
  apiCall: () => Promise<any>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await apiCall();
      setData(response.data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [apiCall]);

  useEffect(() => {
    fetchData();
  }, dependencies);

  return { data, loading, error, refetch: fetchData };
}

/**
 * Files hooks
 */
export function useFiles(params?: {
  page?: number;
  limit?: number;
  uploadType?: string;
}) {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [meta, setMeta] = useState<any>(null);

  const fetchFiles = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.files.getAll(params);
      setFiles(Array.isArray(response.data) ? response.data : []);
      setMeta(response.meta);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [params?.page, params?.limit, params?.uploadType]);

  useEffect(() => {
    fetchFiles();
  }, [fetchFiles]);

  return { data: files, files, loading, error, refetch: fetchFiles, meta };
}

export function useFile(fileId: string | null) {
  return useApi(
    () => (fileId ? api.files.getById(fileId) : Promise.resolve({ data: null })),
    [fileId]
  );
}

export function useFileStats() {
  return useApi(() => api.files.getStats(), []);
}

/**
 * Upload file hook
 */
export function useFileUpload() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<Error | null>(null);

  const upload = async (file: File, uploadType: 'pdf' | 'image' | 'photo' | 'audio') => {
    try {
      setUploading(true);
      setError(null);
      setProgress(0);

      // Use the new direct upload method
      const { data: uploadData } = await api.files.uploadDirect(file, uploadType);

      if (!uploadData) {
        throw new Error('Failed to upload file');
      }

      setProgress(50);

      // File is automatically processed by the backend
      // Just wait a bit for initial processing
      await new Promise(resolve => setTimeout(resolve, 500));

      setProgress(75);

      // Classify file
      await api.classification.classify(uploadData.fileId);

      setProgress(100);

      return uploadData.fileId;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setUploading(false);
    }
  };

  return { upload, uploading, progress, error };
}

/**
 * Classification hooks
 */
export function useClassifications(params?: {
  categoryType?: string;
  looseEnd?: boolean;
  page?: number;
}) {
  return useApi(
    () => api.classification.getAll(params),
    [params?.categoryType, params?.looseEnd, params?.page]
  );
}

export function useClassification(fileId: string | null) {
  return useApi(
    () =>
      fileId
        ? api.classification.getByFileId(fileId)
        : Promise.resolve({ data: null }),
    [fileId]
  );
}

export function useClassificationStats() {
  return useApi(() => api.classification.getStats(), []);
}

/**
 * Reminders hooks
 */
export function useReminders(params?: {
  status?: 'active' | 'completed' | 'stale';
  upcoming?: boolean;
  page?: number;
}) {
  const [reminders, setReminders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchReminders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.reminders.getAll(params);
      setReminders(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, [params?.status, params?.upcoming, params?.page]);

  useEffect(() => {
    fetchReminders();
  }, [fetchReminders]);

  return { data: reminders, reminders, loading, error, refetch: fetchReminders };
}

export function useReminder(reminderId: string | null) {
  return useApi(
    () =>
      reminderId
        ? api.reminders.getById(reminderId)
        : Promise.resolve({ data: null }),
    [reminderId]
  );
}

export function useReminderSuggestion(fileId: string | null) {
  return useApi(
    () =>
      fileId
        ? api.reminders.getSuggestion(fileId)
        : Promise.resolve({ data: null }),
    [fileId]
  );
}

export function useReminderStats() {
  return useApi(() => api.reminders.getStats(), []);
}

export function useOverdueReminders() {
  return useApi(() => api.reminders.getOverdue(), []);
}

/**
 * Reminder actions hook
 */
export function useReminderActions() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const snooze = async (reminderId: string, days: number = 7) => {
    try {
      setLoading(true);
      setError(null);
      await api.reminders.snooze(reminderId, days);
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const ignore = async (reminderId: string) => {
    try {
      setLoading(true);
      setError(null);
      await api.reminders.ignore(reminderId);
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const complete = async (reminderId: string) => {
    try {
      setLoading(true);
      setError(null);
      await api.reminders.complete(reminderId);
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { snooze, ignore, complete, loading, error };
}

/**
 * Timeline hooks
 */
export function useTimeline(params?: {
  page?: number;
  limit?: number;
  categoryType?: string;
}) {
  return useApi(
    () => api.timeline.get(params),
    [params?.page, params?.limit, params?.categoryType]
  );
}

export function useWeeklyDigest(weekOffset: number = 0) {
  return useApi(() => api.timeline.getWeeklyDigest(weekOffset), [weekOffset]);
}
