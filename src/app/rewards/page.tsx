'use client';

import { useState, useEffect } from 'react';
import { Trophy, Gift, Calendar, CheckCircle2, Sparkles, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface CheckInData {
  dates: string[]; // ISO date strings
  lastCheckIn: string | null;
  streak: number;
}

interface Reward {
  days: number;
  title: string;
  description: string;
  emoji: string;
}

const rewards: Reward[] = [
  { days: 3, title: '小鼓励', description: '向小戴领取小鼓励', emoji: '💝' },
  { days: 7, title: '鲜花一束', description: '向小戴领取鲜花一束', emoji: '💐' },
  { days: 14, title: '特别惊喜', description: '向小戴领取特别惊喜', emoji: '🎁' },
  { days: 30, title: '超级大奖', description: '向小戴领取超级大奖', emoji: '🏆' },
];

export default function RewardsPage() {
  const router = useRouter();
  const [checkInData, setCheckInData] = useState<CheckInData>({
    dates: [],
    lastCheckIn: null,
    streak: 0,
  });

  useEffect(() => {
    const stored = localStorage.getItem('checkInData');
    if (stored) {
      const data = JSON.parse(stored);
      setCheckInData(data);
    }

    // 监听存储变化
    const handleStorageChange = () => {
      const updated = localStorage.getItem('checkInData');
      if (updated) {
        const data = JSON.parse(updated);
        setCheckInData(data);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    // 监听自定义事件（同窗口更新）
    window.addEventListener('checkInDataUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('checkInDataUpdated', handleStorageChange);
    };
  }, []);

  // 生成过去一年的日期数据
  const generateYearData = () => {
    const days: { date: string; count: number }[] = [];
    const today = new Date();
    
    // 生成过去 365 天的数据
    for (let i = 364; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      
      // 检查这一天是否打卡
      const hasCheckIn = checkInData.dates.includes(dateStr);
      days.push({
        date: dateStr,
        count: hasCheckIn ? 1 : 0,
      });
    }
    
    return days;
  };

  const yearData = generateYearData();

  // 获取贡献图的颜色
  const getColor = (count: number) => {
    if (count === 0) return 'bg-gray-100';
    if (count === 1) return 'bg-green-400';
    return 'bg-green-600';
  };

  // 按周分组数据
  const groupByWeeks = () => {
    const weeks: { date: string; count: number }[][] = [];
    let currentWeek: { date: string; count: number }[] = [];
    
    yearData.forEach((day, index) => {
      const date = new Date(day.date);
      const dayOfWeek = date.getDay();
      
      currentWeek.push(day);
      
      // 如果是周日或者是最后一天，开始新的一周
      if (dayOfWeek === 0 || index === yearData.length - 1) {
        weeks.push([...currentWeek]);
        currentWeek = [];
      }
    });
    
    return weeks;
  };

  const weeks = groupByWeeks();
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

  const getAchievedRewards = () => {
    return rewards.filter(r => checkInData.streak >= r.days);
  };

  const getNextReward = () => {
    return rewards.find(r => checkInData.streak < r.days);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50/50">
      <div className="max-w-6xl mx-auto px-10 py-16">
        {/* 返回按钮 */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">返回首页</span>
        </Link>

        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
                奖励系统
              </h1>
              <p className="text-lg text-gray-600 mt-1">查看打卡详情和奖励进度</p>
            </div>
          </div>
        </motion.div>

        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <Calendar className="w-5 h-5 text-pink-500" />
              <span className="text-sm text-gray-600">连续打卡</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{checkInData.streak} 天</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="w-5 h-5 text-green-500" />
              <span className="text-sm text-gray-600">总打卡数</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{checkInData.dates.length} 次</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3 mb-2">
              <Gift className="w-5 h-5 text-amber-500" />
              <span className="text-sm text-gray-600">已获奖励</span>
            </div>
            <p className="text-3xl font-bold text-gray-900">{getAchievedRewards().length} 个</p>
          </motion.div>
        </div>

        {/* 打卡热力图 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">打卡热力图</h2>
          <div className="overflow-x-auto">
            <div className="flex gap-1 items-start">
              {/* 星期标签 */}
              <div className="flex flex-col gap-1 mr-2 pt-6">
                {weekDays.map((day, index) => (
                  <div
                    key={index}
                    className="h-3 text-xs text-gray-500 font-medium"
                    style={{ lineHeight: '12px' }}
                  >
                    {index % 2 === 1 ? day : ''}
                  </div>
                ))}
              </div>
              
              {/* 周数据 */}
              <div className="flex gap-1">
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="flex flex-col gap-1">
                    {week.map((day, dayIndex) => {
                      const date = new Date(day.date);
                      const isToday = day.date === new Date().toISOString().split('T')[0];
                      const tooltip = `${date.toLocaleDateString('zh-CN')}: ${day.count > 0 ? '已打卡' : '未打卡'}`;
                      
                      return (
                        <motion.div
                          key={day.date}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: (weekIndex * 7 + dayIndex) * 0.001 }}
                          className={`w-3 h-3 rounded ${getColor(day.count)} ${
                            isToday ? 'ring-2 ring-pink-500 ring-offset-1' : ''
                          } hover:ring-2 hover:ring-gray-400 cursor-pointer transition-all`}
                          title={tooltip}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            
            {/* 图例 */}
            <div className="flex items-center gap-4 mt-6 text-sm text-gray-600">
              <span>少</span>
              <div className="flex gap-1">
                <div className="w-3 h-3 rounded bg-gray-100" />
                <div className="w-3 h-3 rounded bg-green-400" />
              </div>
              <span>多</span>
              <div className="ml-auto flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-gray-100 border-2 border-pink-500" />
                <span className="text-xs">今天</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 奖励机制 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm mb-12"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">奖励机制</h2>
          <div className="grid grid-cols-2 gap-4">
            {rewards.map((reward, index) => {
              const isAchieved = checkInData.streak >= reward.days;
              const isNext = checkInData.streak < reward.days && 
                            (index === 0 || checkInData.streak >= rewards[index - 1].days);
              
              return (
                <motion.div
                  key={reward.days}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    isAchieved
                      ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-300 shadow-md'
                      : isNext
                      ? 'bg-gradient-to-br from-pink-50 to-rose-50 border-pink-300 shadow-md'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">{reward.emoji}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className={`text-xl font-bold ${
                          isAchieved ? 'text-green-800' : isNext ? 'text-pink-800' : 'text-gray-700'
                        }`}>
                          {reward.title}
                        </h3>
                        {isAchieved && (
                          <CheckCircle2 className="w-5 h-5 text-green-600" />
                        )}
                        {isNext && (
                          <Sparkles className="w-5 h-5 text-pink-600" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{reward.description}</p>
                      <div className="flex items-center justify-between">
                        <span className={`text-sm font-semibold ${
                          isAchieved ? 'text-green-700' : isNext ? 'text-pink-700' : 'text-gray-500'
                        }`}>
                          连续打卡 {reward.days} 天
                        </span>
                        {isNext && (
                          <span className="px-3 py-1 bg-pink-500 text-white rounded-lg text-xs font-bold">
                            下一个目标
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* 下一个奖励提示 */}
        {getNextReward() && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-2xl p-6 border border-pink-200"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">{getNextReward()!.emoji}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  下一个奖励：{getNextReward()!.title}
                </h3>
                <p className="text-gray-700 mb-2">{getNextReward()!.description}</p>
                <p className="text-sm text-gray-600">
                  还需连续打卡 <span className="font-bold text-pink-600">{getNextReward()!.days - checkInData.streak} 天</span>
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

