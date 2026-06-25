const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface RequestOptions extends RequestInit {
  headers?: Record<string, string>;
}

interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
  [key: string]: any;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async request<T = any>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('authToken');
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      const contentType = response.headers.get('content-type');
      let data: any;

      if (contentType?.includes('application/json')) {
        data = await response.json();
      } else {
        data = await response.text();
      }

      if (!response.ok) {
        throw new Error(data?.message || data || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  async register(data: {
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
  }): Promise<ApiResponse> {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(data: {
    email: string;
    password: string;
  }): Promise<ApiResponse> {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async verifyToken(): Promise<ApiResponse> {
    return this.request('/auth/verify', {
      method: 'GET',
    });
  }

  async getUserProfile(): Promise<ApiResponse> {
    return this.request('/user/profile', {
      method: 'GET',
    });
  }

  async updateUserProfile(data: {
    email: string;
    username: string;
  }): Promise<ApiResponse> {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async createLink(data: {
    shortCode: string;
    longUrl: string;
    title?: string;
  }): Promise<ApiResponse> {
    return this.request('/links', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async getUserLinks(page: number = 1, limit: number = 10): Promise<ApiResponse> {
    return this.request(`/links?page=${page}&limit=${limit}`, {
      method: 'GET',
    });
  }

  async getLinkById(id: number | string): Promise<ApiResponse> {
    return this.request(`/links/${id}`, {
      method: 'GET',
    });
  }

  async updateLink(
    id: number | string,
    data: { title?: string }
  ): Promise<ApiResponse> {
    return this.request(`/links/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteLink(id: number | string): Promise<ApiResponse> {
    return this.request(`/links/${id}`, {
      method: 'DELETE',
    });
  }

  async redirectLink(shortCode: string): Promise<ApiResponse> {
    return this.request(`/links/redirect/${shortCode}`, {
      method: 'GET',
    });
  }

  async getAllUsers(page: number = 1, limit: number = 10): Promise<ApiResponse> {
    return this.request(`/admin/users?page=${page}&limit=${limit}`, {
      method: 'GET',
    });
  }

  async getUserById(id: number | string): Promise<ApiResponse> {
    return this.request(`/admin/users/${id}`, {
      method: 'GET',
    });
  }

  async updateUserAsAdmin(
    id: number | string,
    data: { email?: string; username?: string; role?: string }
  ): Promise<ApiResponse> {
    return this.request(`/admin/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteUserAsAdmin(id: number | string): Promise<ApiResponse> {
    return this.request(`/admin/users/${id}`, {
      method: 'DELETE',
    });
  }

  async getStats(): Promise<ApiResponse> {
    return this.request('/admin/stats', {
      method: 'GET',
    });
  }

  async healthCheck(): Promise<ApiResponse> {
    return this.request('/health', {
      method: 'GET',
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);

export default apiClient;
