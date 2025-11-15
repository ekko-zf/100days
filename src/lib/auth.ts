/**
 * 认证相关工具函数
 */

const AUTH_KEY = 'learning_garden_auth';
const USERNAME = 'xiaozhang';
const PASSWORD = '20250807';

export interface AuthState {
  isAuthenticated: boolean;
  username?: string;
  loginTime?: string;
}

/**
 * 验证用户名和密码
 */
export function validateCredentials(username: string, password: string): boolean {
  return username === USERNAME && password === PASSWORD;
}

/**
 * 登录
 */
export function login(username: string, password: string): boolean {
  if (validateCredentials(username, password)) {
    const authState: AuthState = {
      isAuthenticated: true,
      username,
      loginTime: new Date().toISOString(),
    };
    localStorage.setItem(AUTH_KEY, JSON.stringify(authState));
    return true;
  }
  return false;
}

/**
 * 登出
 */
export function logout(): void {
  localStorage.removeItem(AUTH_KEY);
}

/**
 * 检查是否已登录
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false;
  
  const authStr = localStorage.getItem(AUTH_KEY);
  if (!authStr) return false;
  
  try {
    const auth: AuthState = JSON.parse(authStr);
    return auth.isAuthenticated === true;
  } catch {
    return false;
  }
}

/**
 * 获取当前认证状态
 */
export function getAuthState(): AuthState | null {
  if (typeof window === 'undefined') return null;
  
  const authStr = localStorage.getItem(AUTH_KEY);
  if (!authStr) return null;
  
  try {
    return JSON.parse(authStr) as AuthState;
  } catch {
    return null;
  }
}

/**
 * 计算认识天数（从2025年8月7日开始，到今天）
 */
export function getDaysTogether(): number {
  const startDate = new Date('2025-08-07');
  const today = new Date();
  const diffTime = today.getTime() - startDate.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays + 1; // +1 包括起始日
}

