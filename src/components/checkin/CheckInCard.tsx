'use client';

import { useState, useEffect } from 'react';
import { Calendar, CheckCircle2, Gift, Sparkles, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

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

export function CheckInCard() {
  const [checkInData, setCheckInData] = useState<CheckInData>({
    dates: [],
    lastCheckIn: null,
    streak: 0,
  });
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    // 从 localStorage 加载打卡数据
    const stored = localStorage.getItem('checkInData');
    if (stored) {
      const data = JSON.parse(stored);
      setCheckInData(data);
      checkTodayStatus(data);
    }
  }, []);

  const checkTodayStatus = (data: CheckInData) => {
    const today = new Date().toISOString().split('T')[0];
    setIsCheckedIn(data.dates.includes(today));
  };

  const calculateStreak = (dates: string[]): number => {
    if (dates.length === 0) return 0;

    const sortedDates = [...dates].sort().reverse();
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < sortedDates.length; i++) {
      const checkInDate = new Date(sortedDates[i]);
      checkInDate.setHours(0, 0, 0, 0);

      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i);

      if (
        checkInDate.getTime() === expectedDate.getTime() ||
        (i === 0 && checkInDate.getTime() === today.getTime())
      ) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  };

  const handleCheckIn = () => {
    const today = new Date().toISOString().split('T')[0];
    const dates = [...checkInData.dates];

    if (!dates.includes(today)) {
      dates.push(today);
      const streak = calculateStreak(dates);

      const newData: CheckInData = {
        dates,
        lastCheckIn: today,
        streak,
      };

      setCheckInData(newData);
      setIsCheckedIn(true);
      localStorage.setItem('checkInData', JSON.stringify(newData));
      // 触发更新事件
      window.dispatchEvent(new Event('checkInDataUpdated'));

      // 检查是否达到任何奖励里程碑
      const achievedReward = rewards.find(r => streak === r.days);
      if (achievedReward) {
        setShowReward(true);
        setTimeout(() => setShowReward(false), 5000);
      }
    }
  };

  const getNextReward = () => {
    return rewards.find(reward => checkInData.streak < reward.days);
  };

  const getCurrentReward = () => {
    // 找到当前已达成但可能未领取的奖励（最近的一个）
    const achievedRewards = rewards.filter(reward => checkInData.streak >= reward.days);
    return achievedRewards.length > 0 ? achievedRewards[achievedRewards.length - 1] : null;
  };

  const getRewardProgress = (rewardDays: number) => {
    if (checkInData.streak >= rewardDays) return 100;
    return Math.min((checkInData.streak / rewardDays) * 100, 100);
  };

  return (
    <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 rounded-2xl p-6 border border-pink-200/30 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center shadow-lg shadow-pink-500/20">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">学习打卡</h3>
            <p className="text-xs text-gray-600">记录每一天的坚持</p>
          </div>
        </div>
        {checkInData.streak > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/60 rounded-full">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-bold text-gray-900">
              {checkInData.streak} 天
            </span>
          </div>
        )}
      </div>

      {/* 打卡按钮 */}
      {!isCheckedIn ? (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleCheckIn}
          className="w-full py-4 bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 text-white rounded-xl font-semibold text-base shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/40 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          今日打卡
        </motion.button>
      ) : (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold text-base shadow-lg shadow-green-500/30 flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          今日已打卡 ✓
        </motion.div>
      )}

      {/* 下一个奖励提示 */}
      {checkInData.streak > 0 && (
        <div className="mt-4">
          {(() => {
            const nextReward = getNextReward();
            const currentReward = getCurrentReward();
            
            if (nextReward) {
              const remaining = nextReward.days - checkInData.streak;
              return (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-pink-100 to-rose-100 rounded-xl p-4 border border-pink-200/50"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-2xl flex-shrink-0">{nextReward.emoji}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="w-4 h-4 text-pink-600" />
                        <span className="text-sm font-bold text-gray-900">
                          下一个奖励
                        </span>
                      </div>
                      <p className="text-base font-semibold text-gray-900 mb-1">
                        {nextReward.title}
                      </p>
                      <p className="text-sm text-gray-700 mb-2">
                        {nextReward.description}
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-600">还需连续打卡</span>
                        <span className="px-2.5 py-1 bg-pink-500 text-white rounded-lg text-sm font-bold">
                          {remaining} 天
                        </span>
                      </div>
                      {/* 进度条 */}
                      <div className="mt-3">
                        <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${getRewardProgress(nextReward.days)}%` }}
                            transition={{ duration: 0.5 }}
                            className="h-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 rounded-full"
                          />
                        </div>
                        <div className="flex items-center justify-between mt-1 text-xs text-gray-500">
                          <span>{checkInData.streak} / {nextReward.days} 天</span>
                          <span>{Math.round(getRewardProgress(nextReward.days))}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            } else if (currentReward) {
              // 已达成所有奖励
              return (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl p-4 border-2 border-amber-300"
                >
                  <div className="flex items-center gap-2">
                    <Gift className="w-5 h-5 text-amber-600" />
                    <p className="text-sm font-semibold text-amber-900">
                      🎉 太棒了！你已经达成了所有奖励！继续保持这个好习惯！
                    </p>
                  </div>
                </motion.div>
              );
            }
            return null;
          })()}
        </div>
      )}

      {/* 达成奖励的庆祝提示 */}
      <AnimatePresence>
        {showReward && (() => {
          const achievedReward = rewards.find(r => checkInData.streak === r.days);
          if (achievedReward) {
            return (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                className="mt-4 bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-200 rounded-xl p-4 border-2 border-amber-400 shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{achievedReward.emoji}</div>
                  <div>
                    <p className="text-base font-bold text-amber-900 mb-1">
                      🎉 恭喜达成 {achievedReward.days} 天连续打卡！
                    </p>
                    <p className="text-sm font-semibold text-amber-800">
                      {achievedReward.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          }
          return null;
        })()}
      </AnimatePresence>

      {/* 所有奖励列表 */}
      {checkInData.streak > 0 && (
        <div className="mt-4 pt-4 border-t border-pink-200/50">
          <p className="text-xs font-semibold text-gray-600 mb-3">奖励列表</p>
          <div className="space-y-2">
            {rewards.map((reward, index) => {
              const isAchieved = checkInData.streak >= reward.days;
              const isNext = checkInData.streak < reward.days && 
                            (index === 0 || checkInData.streak >= rewards[index - 1].days);
              
              return (
                <motion.div
                  key={reward.days}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center justify-between p-2.5 rounded-lg ${
                    isAchieved
                      ? 'bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200'
                      : isNext
                      ? 'bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-200'
                      : 'bg-white/40 border border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl">{reward.emoji}</span>
                    <div>
                      <p className={`text-sm font-semibold ${
                        isAchieved ? 'text-green-800' : isNext ? 'text-pink-800' : 'text-gray-600'
                      }`}>
                        {reward.title}
                      </p>
                      <p className="text-xs text-gray-500">{reward.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {isAchieved ? (
                      <div className="flex items-center gap-1 px-2 py-1 bg-green-500 text-white rounded-lg text-xs font-bold">
                        <CheckCircle2 className="w-3 h-3" />
                        已达成
                      </div>
                    ) : (
                      <span className="text-xs text-gray-500 font-medium">
                        {reward.days} 天
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* 打卡历史 */}
      {checkInData.dates.length > 0 && (
        <div className="mt-4 pt-4 border-t border-pink-200/50">
          <p className="text-xs text-gray-600 mb-2">最近打卡</p>
          <div className="flex gap-1.5 flex-wrap">
            {checkInData.dates
              .sort()
              .reverse()
              .slice(0, 7)
              .map((date, index) => {
                const isToday = date === new Date().toISOString().split('T')[0];
                return (
                  <motion.div
                    key={date}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium ${
                      isToday
                        ? 'bg-gradient-to-br from-pink-500 to-rose-500 text-white shadow-md'
                        : 'bg-white/60 text-gray-600'
                    }`}
                    title={new Date(date).toLocaleDateString('zh-CN')}
                  >
                    {new Date(date).getDate()}
                  </motion.div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}

