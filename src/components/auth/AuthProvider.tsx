'use client';

import { useEffect, useState, createContext, useContext, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { isAuthenticated as checkAuth, logout } from '@/lib/auth';
import { LoginForm } from './LoginForm';

interface AuthContextType {
  isAuthenticated: boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  logout: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // 检查登录状态
    const checkLogin = () => {
      const auth = checkAuth();
      setIsAuthenticated(auth);
      setIsLoading(false);
      
      // 如果未登录且不在登录页面，显示登录界面
      if (!auth && pathname !== '/login') {
        setShowLogin(true);
      } else if (auth) {
        setShowLogin(false);
      }
    };

    checkLogin();

    // 监听存储变化（多标签页同步）
    const handleStorageChange = () => {
      checkLogin();
    };
    window.addEventListener('storage', handleStorageChange);
    
    // 监听自定义事件（同标签页更新）
    const handleAuthChange = () => {
      checkLogin();
    };
    window.addEventListener('authChanged', handleAuthChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChanged', handleAuthChange);
    };
  }, [pathname]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
    setShowLogin(false);
    // 触发自定义事件通知其他组件
    window.dispatchEvent(new Event('authChanged'));
    if (pathname === '/login') {
      setTimeout(() => {
        router.push('/');
      }, 500); // 延迟一下让动画播放
    }
  };

  const handleLogout = () => {
    logout();
    setIsAuthenticated(false);
    setShowLogin(true);
    window.dispatchEvent(new Event('authChanged'));
    router.push('/login');
  };

  // 加载中状态
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 via-white to-rose-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-8 h-8 border-3 border-pink-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // 如果未登录，显示登录界面
  if (showLogin && pathname !== '/login') {
    return (
      <AuthContext.Provider value={{ isAuthenticated: false, logout: handleLogout }}>
        <AnimatePresence mode="wait">
          <motion.div
            key="login-overlay"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-white"
          >
            <LoginForm onSuccess={handleLoginSuccess} />
          </motion.div>
        </AnimatePresence>
      </AuthContext.Provider>
    );
  }

  // 已登录，显示正常内容
  return (
    <AuthContext.Provider value={{ isAuthenticated, logout: handleLogout }}>
      <AnimatePresence mode="wait">
        {isAuthenticated && (
          <motion.div
            key="main-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </AuthContext.Provider>
  );
}

