'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Music, 
  CloudRain,
  Maximize2,
  Minimize2,
  Settings
} from 'lucide-react';

interface Raindrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
}

// 轻音乐列表
// 提示：你可以将音乐文件放在 public/music/ 目录下，然后使用相对路径
// 例如：'/music/piano.mp3'，或者使用在线音乐URL
const musicList = [
  {
    id: 1,
    title: '轻柔钢琴',
    url: '', // 示例：'/music/piano.mp3' 或在线URL
    artist: '放松音乐',
  },
  {
    id: 2,
    title: '自然之声',
    url: '', // 可以添加你自己的轻音乐
    artist: '环境音乐',
  },
  {
    id: 3,
    title: '宁静时光',
    url: '', // 如果URL为空，将只播放雨声
    artist: '冥想音乐',
  },
]; // 保留所有音乐项，即使URL为空也可以显示提示

// 使用 Web Audio API 生成真实雨声
// 方法：背景噪声 + 随机雨滴撞击声
const generateRainSound = (audioContext: AudioContext, volume: number, intensity: number) => {
  // 创建主混音节点
  const masterGain = audioContext.createGain();
  masterGain.gain.value = volume;

  const nodes: { source: AudioBufferSourceNode | OscillatorNode; gain: GainNode }[] = [];

  // 1. 背景连续雨声 - 使用低通滤波的白噪声
  const backgroundBufferSize = 2 * audioContext.sampleRate;
  const backgroundBuffer = audioContext.createBuffer(1, backgroundBufferSize, audioContext.sampleRate);
  const backgroundOutput = backgroundBuffer.getChannelData(0);
  
  // 生成平滑的粉红噪声（更自然的雨声背景）
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < backgroundBufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    backgroundOutput[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    backgroundOutput[i] *= 0.11;
    b6 = white * 0.115926;
  }

  const backgroundSource = audioContext.createBufferSource();
  backgroundSource.buffer = backgroundBuffer;
  backgroundSource.loop = true;

  // 低通滤波，模拟雨水落在不同表面的声音
  const lowpass1 = audioContext.createBiquadFilter();
  lowpass1.type = 'lowpass';
  lowpass1.frequency.value = 1200 + intensity * 8;
  lowpass1.Q.value = 1;

  const lowpass2 = audioContext.createBiquadFilter();
  lowpass2.type = 'lowpass';
  lowpass2.frequency.value = 800 + intensity * 5;
  lowpass2.Q.value = 0.5;

  const backgroundGain = audioContext.createGain();
  backgroundGain.gain.value = 0.25 * (0.5 + intensity / 200);

  backgroundSource.connect(lowpass1);
  lowpass1.connect(lowpass2);
  lowpass2.connect(backgroundGain);
  backgroundGain.connect(masterGain);

  nodes.push({ source: backgroundSource, gain: backgroundGain });

  // 2. 随机雨滴撞击声 - 使用振荡器模拟单个雨滴
  const createRaindrop = () => {
    const oscillator = audioContext.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = 800 + Math.random() * 1200; // 800-2000 Hz

    const envelope = audioContext.createGain();
    envelope.gain.setValueAtTime(0, audioContext.currentTime);
    envelope.gain.linearRampToValueAtTime(0.1 * (0.3 + intensity / 200), audioContext.currentTime + 0.001);
    envelope.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.05 + Math.random() * 0.1);

    const filter = audioContext.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1000 + Math.random() * 1000;
    filter.Q.value = 2 + Math.random() * 3;

    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(masterGain);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.2);

    return { oscillator, gain: envelope };
  };

  // 3. 高频雨滴撞击（更细小的雨滴）
  const createLightRaindrop = () => {
    const oscillator = audioContext.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = 2000 + Math.random() * 2000;

    const envelope = audioContext.createGain();
    envelope.gain.setValueAtTime(0, audioContext.currentTime);
    envelope.gain.linearRampToValueAtTime(0.05 * (0.3 + intensity / 200), audioContext.currentTime + 0.0005);
    envelope.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.02 + Math.random() * 0.03);

    const filter = audioContext.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2500 + Math.random() * 1500;
    filter.Q.value = 3 + Math.random() * 2;

    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(masterGain);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.1);

    return { oscillator, gain: envelope };
  };

  // 定时器：随机触发雨滴声
  const scheduleRaindrops = () => {
    if (!audioContext || audioContext.state !== 'running') return;

    // 根据强度决定雨滴频率
    const baseInterval = 200 - intensity * 1.5; // 强度越高，间隔越短
    const lightInterval = 100 - intensity * 0.8;

    // 大雨滴
    const heavyTimer = setInterval(() => {
      if (audioContext.state === 'running') {
        createRaindrop();
      }
    }, baseInterval + Math.random() * baseInterval);

    // 小雨滴
    const lightTimer = setInterval(() => {
      if (audioContext.state === 'running') {
        createLightRaindrop();
      }
    }, lightInterval + Math.random() * lightInterval);

    return () => {
      clearInterval(heavyTimer);
      clearInterval(lightTimer);
    };
  };

  return { 
    sources: nodes.map(n => n.source),
    gainNode: masterGain,
    scheduleRaindrops 
  };
};

export function RainyRelax() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rainVolume, setRainVolume] = useState(0.7);
  const [musicVolume, setMusicVolume] = useState(0.5);
  const [isRainMuted, setIsRainMuted] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [currentMusicIndex, setCurrentMusicIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [rainIntensity, setRainIntensity] = useState(50); // 雨滴数量

  const musicAudioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const raindropsRef = useRef<Raindrop[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const rainSoundSourceRef = useRef<{ 
    sources: (AudioBufferSourceNode | OscillatorNode)[]; 
    gainNode: GainNode;
    scheduleRaindrops?: () => (() => void) | undefined;
    cleanupSchedule?: () => void;
  } | null>(null);

  // 初始化Canvas和雨滴
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initRaindrops();
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [rainIntensity, isFullscreen]);

  // 初始化雨滴
  const initRaindrops = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const count = Math.floor((rainIntensity / 100) * 200); // 根据强度调整数量
    raindropsRef.current = [];

    for (let i = 0; i < count; i++) {
      raindropsRef.current.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        length: 10 + Math.random() * 20,
        speed: 2 + Math.random() * 4,
        opacity: 0.3 + Math.random() * 0.4,
      });
    }
  };

  // 绘制雨滴动画
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 绘制雨滴（不同大小和透明度，更真实）
      raindropsRef.current.forEach((drop) => {
        // 根据雨滴长度调整线宽和颜色
        const lineWidth = Math.max(1, drop.length / 15);
        const alpha = Math.min(0.8, drop.opacity * (drop.length / 20));
        
        ctx.strokeStyle = `rgba(173, 216, 230, ${alpha})`;
        ctx.lineWidth = lineWidth;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + drop.speed * 0.3, drop.y + drop.length); // 略微倾斜
        ctx.stroke();

        // 更新位置
        drop.y += drop.speed;
        drop.x += drop.speed * 0.1; // 轻微的水平移动
        
        if (drop.y > canvas.height || drop.x > canvas.width) {
          drop.y = -drop.length - Math.random() * 100;
          drop.x = Math.random() * canvas.width;
        }
        if (drop.x < 0) {
          drop.x = canvas.width;
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // 初始化音频上下文
  useEffect(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }, []);

  // 雨声控制（使用生成的雨声）
  useEffect(() => {
    if (!audioContextRef.current) return;

    const updateRainVolume = () => {
      if (rainSoundSourceRef.current) {
        rainSoundSourceRef.current.gainNode.gain.value = isRainMuted ? 0 : rainVolume * 0.4;
      }
    };

    updateRainVolume();
  }, [rainVolume, isRainMuted]);

  // 当强度改变时，重新生成雨声
  useEffect(() => {
    if (isPlaying && rainSoundSourceRef.current && audioContextRef.current) {
      // 停止旧的雨声
      const oldSource = rainSoundSourceRef.current;
      oldSource.sources.forEach((source) => {
        try {
          if ('stop' in source && typeof source.stop === 'function') {
            source.stop();
          }
        } catch (e) {
          // 忽略已停止的节点错误
        }
      });
      if (oldSource.cleanupSchedule) {
        oldSource.cleanupSchedule();
      }

      // 生成新的雨声
      const rainSound = generateRainSound(
        audioContextRef.current, 
        rainVolume * 0.4, 
        rainIntensity
      );
      rainSound.gainNode.connect(audioContextRef.current.destination);
      rainSound.sources.forEach((source) => {
        if ('start' in source && typeof source.start === 'function') {
          source.start(0);
        }
      });
      
      const cleanup = rainSound.scheduleRaindrops?.();
      rainSoundSourceRef.current = { ...rainSound, cleanupSchedule: cleanup };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rainIntensity]); // 只在强度改变时触发

  // 轻音乐控制
  useEffect(() => {
    const musicAudio = musicAudioRef.current;
    if (musicAudio) {
      musicAudio.volume = isMusicMuted ? 0 : musicVolume;
      musicAudio.loop = true;
    }
  }, [musicVolume, isMusicMuted]);

  // 播放/暂停
  const handlePlayPause = async () => {
    const musicAudio = musicAudioRef.current;

    if (isPlaying) {
      // 停止雨声
      if (rainSoundSourceRef.current) {
        rainSoundSourceRef.current.sources.forEach((source) => {
          if ('stop' in source) source.stop();
        });
        if (rainSoundSourceRef.current.cleanupSchedule) {
          rainSoundSourceRef.current.cleanupSchedule();
        }
        rainSoundSourceRef.current = null;
      }
      // 暂停音乐
      musicAudio?.pause();
    } else {
      try {
        // 恢复音频上下文（浏览器需要用户交互）
        if (audioContextRef.current?.state === 'suspended') {
          await audioContextRef.current.resume();
        }

        // 开始播放生成的雨声
        if (audioContextRef.current && !rainSoundSourceRef.current) {
          const rainSound = generateRainSound(
            audioContextRef.current, 
            rainVolume * 0.4, 
            rainIntensity
          );
          rainSound.gainNode.connect(audioContextRef.current.destination);
          rainSound.sources.forEach((source) => {
            if ('start' in source) source.start(0);
          });
          
          const cleanup = rainSound.scheduleRaindrops?.();
          rainSoundSourceRef.current = { ...rainSound, cleanupSchedule: cleanup };
        }

        // 播放音乐（如果URL有效）
        if (musicAudio && currentMusic.url) {
          try {
            await musicAudio.play();
          } catch (musicError) {
            console.warn('轻音乐播放失败，继续播放雨声:', musicError);
          }
        }
      } catch (error) {
        console.error('播放音频失败:', error);
      }
    }

    setIsPlaying(!isPlaying);
  };

  // 切换音乐
  const handleNextMusic = () => {
    if (musicList.length === 0) return;
    
    const availableMusic = musicList.filter(m => m.url);
    if (availableMusic.length === 0) return;
    
    // 找到下一个有URL的音乐
    let nextIndex = currentMusicIndex;
    let attempts = 0;
    do {
      nextIndex = (nextIndex + 1) % musicList.length;
      attempts++;
    } while (!musicList[nextIndex].url && attempts < musicList.length);
    
    if (musicList[nextIndex].url) {
      setCurrentMusicIndex(nextIndex);
      
      if (musicAudioRef.current) {
        musicAudioRef.current.src = musicList[nextIndex].url;
        if (isPlaying) {
          musicAudioRef.current.play().catch(err => {
            console.warn('切换音乐失败:', err);
          });
        }
      }
    }
  };

  // 全屏切换
  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // 监听全屏变化
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const currentMusic = musicList[currentMusicIndex] || musicList[0] || null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
      style={{ height: isFullscreen ? '100vh' : '600px' }}
    >
      {/* Canvas 雨景背景 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full bg-gradient-to-b from-slate-800 via-slate-700 to-slate-900"
        style={{ background: 'linear-gradient(to bottom, #1e293b, #334155, #0f172a)' }}
      />

      {/* 内容层 */}
      <div className="relative z-10 h-full flex flex-col p-8 text-white">
        {/* 标题区域 */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2 flex items-center gap-3">
              <CloudRain className="w-8 h-8" />
              雨天放松
            </h2>
            <p className="text-gray-300 text-sm">听雨声，看雨景，享受宁静时光</p>
          </div>
          
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowSettings(!showSettings)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Settings className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleFullscreen}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* 设置面板 */}
        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 p-4 bg-white/10 rounded-xl backdrop-blur-sm"
            >
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-300 mb-2 block">
                    雨滴强度: {rainIntensity}%
                  </label>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={rainIntensity}
                    onChange={(e) => {
                      setRainIntensity(Number(e.target.value));
                      initRaindrops();
                    }}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 中间控制区域 */}
        <div className="flex-1 flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePlayPause}
            className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all shadow-xl"
          >
            {isPlaying ? (
              <Pause className="w-12 h-12 text-white" />
            ) : (
              <Play className="w-12 h-12 text-white ml-1" />
            )}
          </motion.button>
        </div>

        {/* 底部控制栏 */}
        <div className="space-y-6">
          {/* 雨声控制 */}
          <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <CloudRain className="w-5 h-5" />
                <span className="font-medium">雨声</span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={rainVolume}
                  onChange={(e) => setRainVolume(Number(e.target.value))}
                  className="w-32 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsRainMuted(!isRainMuted)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  {isRainMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </motion.button>
              </div>
            </div>
          </div>

          {/* 轻音乐控制 */}
          {musicList.length > 0 && currentMusic ? (
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 flex-1">
                  <Music className="w-5 h-5" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{currentMusic.title}</div>
                    <div className="text-xs text-gray-400">
                      {currentMusic.url ? currentMusic.artist : '（请在代码中添加音乐URL）'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {musicList.length > 1 && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleNextMusic}
                      className="px-3 py-1.5 text-xs bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                    >
                      下一首
                    </motion.button>
                  )}
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={musicVolume}
                    onChange={(e) => setMusicVolume(Number(e.target.value))}
                    className="w-32 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                    disabled={!currentMusic.url}
                  />
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsMusicMuted(!isMusicMuted)}
                    className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors disabled:opacity-50"
                    disabled={!currentMusic.url}
                  >
                    {isMusicMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </motion.button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm text-center">
              <p className="text-sm text-gray-300">
                💡 提示：雨声已自动生成，如需添加轻音乐，请在代码中配置音乐URL
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 隐藏的音乐音频元素 */}
      {currentMusic.url && (
        <audio 
          ref={musicAudioRef} 
          src={currentMusic.url} 
          preload="auto"
          onError={(e) => {
            console.warn('音乐加载失败，可以继续使用雨声功能');
          }}
        />
      )}
    </motion.div>
  );
}

