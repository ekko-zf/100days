'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { LoginForm } from '@/components/auth/LoginForm';
import { isAuthenticated } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();

  useEffect(() => {
    // 如果已登录，重定向到首页
    if (isAuthenticated()) {
      router.push('/');
    }
  }, [router]);

  const handleLoginSuccess = () => {
    // 添加成功动画的延迟
    setTimeout(() => {
      router.push('/');
    }, 300);
  };

  return <LoginForm onSuccess={handleLoginSuccess} />;
}

