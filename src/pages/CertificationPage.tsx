import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Video, 
  MessageSquare, 
  GraduationCap, 
  BookOpen,
  ArrowRight,
  Loader2,
  Lock,
  User
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';
import { useStudyStore } from '../store/useStudyStore';
import { UserRole } from '../types';
import { cn } from '../lib/utils';

const carouselItems = [
  {
    id: 1,
    title: '📹 名师课程',
    description: '优质老师录制精品课程，系统化知识体系',
    icon: <Video className="w-12 h-12 text-blue-500" />,
    gradient: 'from-blue-50 to-indigo-100',
    borderColor: 'border-blue-200'
  },
  {
    id: 2,
    title: '📅 智能课表',
    description: '自动同步学校课程，学习安排一目了然',
    icon: <BookOpen className="w-12 h-12 text-blue-500" />,
    gradient: 'from-blue-50 to-indigo-100',
    borderColor: 'border-blue-200'
  },
  {
    id: 3,
    title: '💬 互动社区',
    description: '布置作业、在线批改、即时反馈，学习更高效',
    icon: <MessageSquare className="w-12 h-12 text-emerald-500" />,
    gradient: 'from-emerald-50 to-teal-100',
    borderColor: 'border-emerald-200'
  }
];

const CertificationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const role = (searchParams.get('role') as UserRole) || 'student';
  const { certifyRole } = useStudyStore();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [direction, setDirection] = useState(0);

  // Student login state
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % carouselItems.length);
  }, []);

  useEffect(() => {
    if (role === 'teacher') {
      const timer = setInterval(() => {
        nextSlide();
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [nextSlide, role]);

  const handleTeacherLogin = () => {
    setIsLoggingIn(true);
    toast.info('正在登录...');
    
    setTimeout(() => {
      certifyRole('teacher');
      toast.success('登录成功！欢迎回来');
      navigate('/main');
    }, 1000);
  };

  const handleStudentLogin = () => {
    if (!/^\d{8,10}$/.test(account)) {
      setLoginError('账号必须为8~10位数字');
      return;
    }
    if (password !== '666666') {
      setLoginError('密码错误');
      return;
    }
    
    setLoginError('');
    setIsLoggingIn(true);
    toast.info('正在登录...');
    
    setTimeout(() => {
      certifyRole('student');
      toast.success('登录成功！欢迎回来');
      navigate('/main');
    }, 1000);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  return (
    <div className="min-h-screen bg-white flex flex-col p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-10">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-slate-600" />
        </button>
        <span className="text-lg font-black text-slate-900">登录求学</span>
        <div className="w-10" />
      </div>

      {role === 'student' ? (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col"
        >
          <div className="mb-10">
            <h1 className="text-3xl font-black text-slate-900 mb-2">👨‍🎓 学生登录</h1>
            <p className="text-slate-500 font-medium">输入你的学号和密码，开启学习之旅</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">学号 / 账号</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input 
                  placeholder="请输入8~10位数字学号" 
                  className="h-14 pl-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-blue-500 transition-all text-base font-bold"
                  value={account}
                  onChange={(e) => setAccount(e.target.value)}
                  type="number"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">登录密码</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input 
                  placeholder="请输入6位密码" 
                  type="password"
                  className="h-14 pl-12 rounded-2xl border-slate-100 bg-slate-50 focus:bg-white focus:ring-blue-500 transition-all text-base font-bold"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {loginError && (
              <p className="text-rose-500 text-xs font-bold ml-1">{loginError}</p>
            )}

            <Button 
              className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-lg font-black shadow-xl shadow-blue-100 mt-4"
              onClick={handleStudentLogin}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>立即登录 <ArrowRight className="ml-2 w-5 h-5" /></>
              )}
            </Button>
          </div>

          <div className="mt-auto pt-10 text-center">
            <p className="text-[10px] text-slate-400 font-bold leading-relaxed">
              登录即表示你已阅读并同意 <span className="text-blue-600">《用户服务协议》</span> <br />
              和 <span className="text-blue-600">《隐私政策》</span>
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="flex-1 flex flex-col">
          {/* Carousel */}
          <div className="relative h-72 mb-10 overflow-hidden rounded-3xl">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br border-b-4",
                  carouselItems[currentIndex].gradient,
                  carouselItems[currentIndex].borderColor
                )}
              >
                <div className="mb-6 p-4 bg-white/50 backdrop-blur-sm rounded-3xl shadow-sm">
                  {carouselItems[currentIndex].icon}
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  {carouselItems[currentIndex].title}
                </h3>
                <p className="text-slate-600 font-medium">
                  {carouselItems[currentIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>
            
            {/* Dots */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2 z-20">
              {carouselItems.map((_, idx) => (
                <div 
                  key={idx}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300",
                    idx === currentIndex ? "w-6 bg-blue-600" : "w-1.5 bg-blue-200"
                  )}
                />
              ))}
            </div>
          </div>

          {/* Role Info */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap className="w-5 h-5 text-blue-600" />
              <span className="text-xs font-black text-blue-600 uppercase tracking-widest">教师认证通道</span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">
              欢迎回来，老师
            </h2>
            <p className="text-slate-500 font-medium">
              求学已为您准备好本周的教学计划，点击下方按钮一键开启。
            </p>
          </div>

          {/* Action Button */}
          <div className="mt-auto space-y-4">
            <Button 
              className="w-full h-16 rounded-2xl bg-slate-900 hover:bg-slate-800 text-lg font-black shadow-xl shadow-slate-200"
              onClick={handleTeacherLogin}
              disabled={isLoggingIn}
            >
              {isLoggingIn ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>一键认证登录 <ArrowRight className="ml-2 w-5 h-5" /></>
              )}
            </Button>
            
            <p className="text-[10px] text-center text-slate-400 font-bold leading-relaxed">
              登录即表示你已阅读并同意 <span className="text-slate-900">《用户服务协议》</span> <br />
              和 <span className="text-slate-900">《隐私政策》</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificationPage;
