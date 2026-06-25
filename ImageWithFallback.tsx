import { apiClient } from './client';

interface User {
  id: number;
  email: string;
  username: string;
  role: string;
}

class AuthService {
  private readonly TOKEN_KEY = 'authToken';
  private readonly USER_KEY = 'authUser';

  async register(data: {
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
  }): Promise<{ token: string; user: User }> {
    const response = await apiClient.register(data);

    if (response.success && response.token) {
      this.setToken(response.token);
      this.setUser(response.user);
      return {
        token: response.token,
        user: response.user,
      };
    }

    throw new Error(response.message || 'Registration failed');
  }

  async login(data: {
    email: string;
    password: string;
  }): Promise<{ token: string; user: User }> {
    const response = await apiClient.login(data);

    if (response.success && response.token) {
      this.setToken(response.token);
      this.setUser(response.user);
      return {
        token: response.token,
        user: response.user,
      };
    }

    throw new Error(response.message || 'Login failed');
  }

  async verifyToken(): Promise<User | null> {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      const response = await apiClient.verifyToken();

      if (response.success && response.user) {
        this.setUser(response.user);
        return response.user;
      }

      this.logout();
      return null;
    } catch {
      this.logout();
      return null;
    }
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getUser(): User | null {
    const user = localStorage.getItem(this.USER_KEY);
    return user ? JSON.parse(user) : null;
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const user = this.getUser();
    return user?.role === 'admin';
  }

  private setToken(token: string): void {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  private setUser(user: User): void {
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }
}

export const authService = new AuthService();
export default authService;
