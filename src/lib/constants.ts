export const CATEGORIES = [
  '编程学习',
  '读书笔记',
  '课程笔记',
  '每日总结',
  '灵感记录',
] as const;

export const GREETINGS = {
  morning: [
    '早安，今天也要加油鸭 ☀️',
    '新的一天，充满希望 🌅',
    '早起的你最美丽 ✨',
  ],
  afternoon: [
    '下午好，别忘了休息一下 🌸',
    '午后时光，适合学习 📚',
    '下午茶时间到啦 ☕',
  ],
  evening: [
    '晚上好，今天辛苦啦 🌙',
    '夜晚的学习格外宁静 🌟',
    '晚风轻拂，陪你学习 🍃',
  ],
  night: [
    '夜深了，早点休息吧 💤',
    '熬夜对身体不好哦 😴',
    '明天继续加油，晚安 🌛',
  ],
};

export const ENCOURAGEMENTS = [
  '每一次努力都值得被记录',
  '你的进步我都看在眼里',
  '慢慢来，不着急',
  '相信自己，你很棒',
  '今天的你比昨天更优秀',
  '学习的路上我陪着你',
  '小小的进步也是进步',
  '你的认真让我骄傲',
];

export const MILESTONES = {
  1: '太棒了！第一篇学习笔记诞生啦 🎉',
  10: '已经10篇了，坚持就是胜利 💪',
  50: '50篇！你的知识库越来越丰富了 📚',
  100: '100篇！这是了不起的成就 🏆',
};

export const STREAK_MESSAGES = {
  7: '连续学习7天，养成了好习惯 🔥',
  30: '30天打卡，你的毅力令人钦佩 ⭐',
  100: '100天！这是真正的自律 👑',
};

export const ACHIEVEMENTS = [
  {
    id: 'first-article',
    name: '初出茅庐',
    description: '发布第一篇文章',
    icon: '🏆',
    target: 1,
    category: 'writing' as const,
  },
  {
    id: 'article-10',
    name: '小有所成',
    description: '发布10篇文章',
    icon: '✨',
    target: 10,
    category: 'writing' as const,
  },
  {
    id: 'article-50',
    name: '知识渊博',
    description: '发布50篇文章',
    icon: '📚',
    target: 50,
    category: 'writing' as const,
  },
  {
    id: 'article-100',
    name: '大师级作者',
    description: '发布100篇文章',
    icon: '👑',
    target: 100,
    category: 'writing' as const,
  },
  {
    id: 'streak-7',
    name: '一周坚持',
    description: '连续学习7天',
    icon: '🔥',
    target: 7,
    category: 'streak' as const,
  },
  {
    id: 'streak-30',
    name: '月度冠军',
    description: '连续学习30天',
    icon: '⭐',
    target: 30,
    category: 'streak' as const,
  },
  {
    id: 'streak-100',
    name: '百日修行',
    description: '连续学习100天',
    icon: '💎',
    target: 100,
    category: 'streak' as const,
  },
];

