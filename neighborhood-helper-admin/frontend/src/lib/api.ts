import axios, { AxiosInstance, AxiosResponse } from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Token expired or invalid
          this.clearAuthToken();
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  private getAuthToken(): string | undefined {
    return Cookies.get('admin_token');
  }

  public setAuthToken(token: string): void {
    Cookies.set('admin_token', token, { expires: 1 }); // 1 day
  }

  public clearAuthToken(): void {
    Cookies.remove('admin_token');
  }

  // Authentication endpoints
  public async login(email: string, password: string) {
    const response = await this.client.post('/api/auth/login', { email, password });
    if (response.data.token) {
      this.setAuthToken(response.data.token);
    }
    return response.data;
  }

  public async getCurrentUser() {
    const response = await this.client.get('/api/auth/me');
    return response.data;
  }

  public logout(): void {
    this.clearAuthToken();
  }

  // Dashboard endpoints
  public async getDashboardStats() {
    const response = await this.client.get('/api/admin/dashboard/stats');
    return response.data;
  }

  public async getDashboardActivity(limit = 10) {
    const response = await this.client.get(`/api/admin/dashboard/activity?limit=${limit}`);
    return response.data;
  }

  public async getActivityChartData(days = 7) {
    const response = await this.client.get(`/api/admin/dashboard/charts/activity?days=${days}`);
    return response.data;
  }

  // User management endpoints
  public async getUsers(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  } = {}) {
    const response = await this.client.get('/api/users', { params });
    return response.data;
  }

  public async getUser(id: number) {
    const response = await this.client.get(`/api/users/${id}`);
    return response.data;
  }

  public async suspendUser(id: number, reason?: string) {
    const response = await this.client.put(`/api/users/${id}/suspend`, { reason });
    return response.data;
  }

  public async unsuspendUser(id: number) {
    const response = await this.client.put(`/api/users/${id}/unsuspend`);
    return response.data;
  }

  // Content management endpoints
  public async getRequests(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    category?: string;
  } = {}) {
    const response = await this.client.get('/api/content/requests', { params });
    return response.data;
  }

  public async getOffers(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  } = {}) {
    const response = await this.client.get('/api/content/offers', { params });
    return response.data;
  }

  // Moderation endpoints
  public async getReports(params: {
    page?: number;
    limit?: number;
    status?: string;
  } = {}) {
    const response = await this.client.get('/api/moderation/reports', { params });
    return response.data;
  }

  // Analytics endpoints
  public async getAnalyticsOverview() {
    const response = await this.client.get('/api/analytics/overview');
    return response.data;
  }

  // Support endpoints
  public async getSupportTickets(params: {
    page?: number;
    limit?: number;
    status?: string;
    priority?: string;
  } = {}) {
    const response = await this.client.get('/api/support/tickets', { params });
    return response.data;
  }

  // System endpoints
  public async getSystemHealth() {
    const response = await this.client.get('/api/admin/system/health');
    return response.data;
  }

  // Generic request method
  public async request<T>(method: string, url: string, data?: any): Promise<T> {
    const response: AxiosResponse<T> = await this.client.request({
      method,
      url,
      data,
    });
    return response.data;
  }
}

// Export singleton instance
export const apiClient = new ApiClient();
export default apiClient;
