/**
 * API Client for miRecall Memory Backend
 * 
 * Usage:
 * import { api } from '@/lib/api';
 * const files = await api.files.getAll();
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Default user ID for development (replace with actual auth token in production)
const DEV_USER_ID = 'test-user';

/**
 * Generic API response type
 */
interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: {
    code?: string;
    details?: any;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
  };
}

/**
 * HTTP client with error handling
 */
class HttpClient {
  private baseUrl: string;
  private userId: string;

  constructor(baseUrl: string, userId: string = DEV_USER_ID) {
    this.baseUrl = baseUrl;
    this.userId = userId;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'x-user-id': this.userId, // For development; use Authorization: Bearer <token> in production
      ...options.headers,
    };

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data: ApiResponse<T> = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async get<T>(endpoint: string, params?: Record<string, any>): Promise<ApiResponse<T>> {
    const queryString = params
      ? '?' + new URLSearchParams(params).toString()
      : '';
    return this.request<T>(`${endpoint}${queryString}`, { method: 'GET' });
  }

  async post<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  async patch<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  async upload<T>(endpoint: string, formData: FormData): Promise<ApiResponse<T>> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const headers: HeadersInit = {
      'x-user-id': this.userId,
    };

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: formData,
      });

      const data: ApiResponse<T> = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('Upload Error:', error);
      throw error;
    }
  }

  setUserId(userId: string) {
    this.userId = userId;
  }
}

const client = new HttpClient(API_BASE_URL);

/**
 * Files API
 */
export const filesApi = {
  /**
   * Direct file upload using multer (multipart/form-data)
   * This is the preferred method for uploading files
   */
  uploadDirect: async (file: File, uploadType: 'pdf' | 'image' | 'photo' | 'audio') => {
    const formData = new FormData();
    formData.append('file', file);

    // Send uploadType as query parameter since multipart body isn't parsed yet
    return client.upload<{
      fileId: string;
      fileUrl: string;
      fileKey: string;
      file: any;
    }>(`/files/upload-direct?uploadType=${uploadType}`, formData);
  },

  /**
   * Create upload URL (legacy pre-signed URL method)
   * Use uploadDirect instead for better performance
   */
  createUpload: async (params: {
    fileName: string;
    fileType: string;
    uploadType: 'pdf' | 'image' | 'photo' | 'audio';
  }) => {
    return client.post<{
      fileId: string;
      uploadUrl: string;
      fileUrl: string;
    }>('/files/upload', params);
  },

  /**
   * Process uploaded file
   */
  processFile: async (fileId: string) => {
    return client.post(`/files/${fileId}/process`);
  },

  /**
   * Get all files
   */
  getAll: async (params?: {
    page?: number;
    limit?: number;
    uploadType?: string;
    processingStatus?: string;
  }) => {
    return client.get('/files', params);
  },

  /**
   * Get file by ID
   */
  getById: async (fileId: string) => {
    return client.get(`/files/${fileId}`);
  },

  /**
   * Update file metadata
   */
  updateMetadata: async (fileId: string, metadata: Record<string, any>) => {
    return client.patch(`/files/${fileId}`, { metadata });
  },

  /**
   * Delete file
   */
  delete: async (fileId: string) => {
    return client.delete(`/files/${fileId}`);
  },

  /**
   * Get file statistics
   */
  getStats: async () => {
    return client.get('/files/stats');
  },
};

/**
 * Classification API
 */
export const classificationApi = {
  /**
   * Classify a file
   */
  classify: async (fileId: string) => {
    return client.post(`/classification/${fileId}`);
  },

  /**
   * Get classification for a file
   */
  getByFileId: async (fileId: string) => {
    return client.get(`/classification/${fileId}`);
  },

  /**
   * Get all classifications
   */
  getAll: async (params?: {
    categoryType?: string;
    looseEnd?: boolean;
    minConfidence?: number;
    page?: number;
    limit?: number;
  }) => {
    return client.get('/classification', params);
  },

  /**
   * Update classification
   */
  update: async (fileId: string, updates: Record<string, any>) => {
    return client.patch(`/classification/${fileId}`, updates);
  },

  /**
   * Delete classification
   */
  delete: async (fileId: string) => {
    return client.delete(`/classification/${fileId}`);
  },

  /**
   * Get classification statistics
   */
  getStats: async () => {
    return client.get('/classification/stats');
  },
};

/**
 * Reminders API
 */
export const remindersApi = {
  /**
   * Create reminder
   */
  create: async (params: {
    fileId: string;
    triggerType: 'time' | 'expiry';
    triggerValue: Date | string;
    title: string;
    description?: string;
  }) => {
    return client.post('/reminders', params);
  },

  /**
   * Get reminder suggestions
   */
  getSuggestion: async (fileId: string) => {
    return client.get(`/reminders/suggest/${fileId}`);
  },

  /**
   * Get all reminders
   */
  getAll: async (params?: {
    status?: 'active' | 'completed' | 'stale';
    triggerType?: 'time' | 'expiry';
    upcoming?: boolean;
    page?: number;
    limit?: number;
  }) => {
    return client.get('/reminders', params);
  },

  /**
   * Get reminder by ID
   */
  getById: async (reminderId: string) => {
    return client.get(`/reminders/${reminderId}`);
  },

  /**
   * Update reminder
   */
  update: async (reminderId: string, updates: Record<string, any>) => {
    return client.patch(`/reminders/${reminderId}`, updates);
  },

  /**
   * Snooze reminder
   */
  snooze: async (reminderId: string, days: number = 7) => {
    return client.post(`/reminders/${reminderId}/snooze`, { days });
  },

  /**
   * Ignore reminder
   */
  ignore: async (reminderId: string) => {
    return client.post(`/reminders/${reminderId}/ignore`);
  },

  /**
   * Complete reminder
   */
  complete: async (reminderId: string) => {
    return client.post(`/reminders/${reminderId}/complete`);
  },

  /**
   * Delete reminder
   */
  delete: async (reminderId: string) => {
    return client.delete(`/reminders/${reminderId}`);
  },

  /**
   * Get overdue reminders
   */
  getOverdue: async () => {
    return client.get('/reminders/overdue');
  },

  /**
   * Get reminder statistics
   */
  getStats: async () => {
    return client.get('/reminders/stats');
  },
};

/**
 * Timeline API
 */
export const timelineApi = {
  /**
   * Get timeline
   */
  get: async (params?: {
    page?: number;
    limit?: number;
    categoryType?: string;
    startDate?: string;
    endDate?: string;
  }) => {
    return client.get('/timeline', params);
  },

  /**
   * Get weekly digest
   */
  getWeeklyDigest: async (weekOffset: number = 0) => {
    return client.get('/digest/weekly', { weekOffset });
  },
};

/**
 * Combined API object
 */
export const api = {
  files: filesApi,
  classification: classificationApi,
  reminders: remindersApi,
  timeline: timelineApi,
  setUserId: (userId: string) => client.setUserId(userId),
};

export default api;
