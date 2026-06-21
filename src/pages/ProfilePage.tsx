import React from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  ChevronRight, 
  LogOut, 
  ShieldCheck, 
  BarChart3, 
  BookMarked, 
  Info,
  Users,
  GraduationCap,
  Star,
  Clock,
  FileX,
  Calendar,
  PlusCircle
} from 'lucide-react';
import { useStudyStore } from '../store/useStudyStore';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const ProfilePage: React.FC = () => {
  const { userRole, certifyRole, wrongNotes } = useStudyStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    certifyRole(null);
    navigate('/');
    toast.info('已退出当前账号');
  };

  const handleMenuClick = (name: string, path?: string) => {
    if (path) {
      navigate(path);
    } else {
      toast.message(`${name} 功能开发中`, {
        description: '请关注后续版本更新'
      });
    }
  };

  const teacherStats = [
    { label: '总学员', value: '1,280', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: '已录课程', value: '12', icon: GraduationCap, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: '课程评分', value: '4.9', icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
  ];

  const studentStats = [
    { label: '已学课程', value: '24', icon: BookMarked, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: '错题本', value: wrongNotes.length.toString(), icon: FileX, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: '学习时长', value: '156h', icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  const stats = userRole === 'teacher' ? teacherStats : studentStats;

  interface MenuItem {
    name: string;
    icon: React.ElementType;
    path?: string;
  }

  const studentMenuItems: MenuItem[] = [
    { name: '学习数据看板', icon: BarChart3, path: '/main/learn' },
    { name: '找班级', icon: Users, path: '/main/join-class' },
    { name: '错题本', icon: FileX, path: '/main/wrong-notes' },
    { name: '课程表', icon: Calendar, path: '/main/schedule' },
    { name: '设置', icon: Settings },
    { name: '关于「求学」', icon: Info },
  ];

  const teacherMenuItems: MenuItem[] = [
    { name: '教学数据看板', icon: BarChart3 },
    { name: '开设班级', icon: PlusCircle, path: '/main/create-class' },
    { name: '班级管理', icon: Users, path: '/main/class-manage' },
    { name: '我的课程管理', icon: BookMarked },
    { name: '设置', icon: Settings },
    { name: '关于「求学」', icon: Info },
  ];

  const menuItems = userRole === 'teacher' ? teacherMenuItems : studentMenuItems;

  return (
    <div className="pb-24 pt-4">
      {/* User Info Header */}
      <div className="flex flex-col items-center mb-8">
        <div className="relative">
          <Avatar className="h-24 w-24 border-4 border-white shadow-xl">
            <AvatarFallback className="bg-blue-600 text-white text-3xl font-bold">
              {userRole === 'teacher' ? '师' : '学'}
            </AvatarFallback>
          </Avatar>
          <div className="absolute -bottom-1 -right-1 bg-blue-500 p-1.5 rounded-full border-2 border-white shadow-sm">
            <ShieldCheck className="w-4 h-4 text-white" />
          </div>
        </div>
        
        <h2 className="mt-4 text-xl font-black text-slate-900">
          {userRole === 'teacher' ? '求学老师' : '求学同学'}
        </h2>
        
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="outline" className="text-[10px] font-bold text-slate-500 border-slate-200">
            ID: 8829103
          </Badge>
          <Badge className="bg-blue-50 text-blue-600 border-none text-[10px] font-bold">
            某某中学
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 px-4 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="p-3 flex flex-col items-center text-center border-slate-100">
              <div className={`p-2 rounded-xl ${stat.bg} mb-2`}>
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <span className="text-xl font-black text-slate-900">{stat.value}</span>
              <span className="text-[10px] text-slate-400 font-bold uppercase">{stat.label}</span>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Menu List */}
      <div className="px-4 space-y-2">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
            onClick={() => handleMenuClick(item.name, item.path)}
          >
            <Card className="p-4 flex items-center justify-between border-slate-50 hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <item.icon className="w-4 h-4 text-slate-600" />
                </div>
                <span className="text-sm font-bold text-slate-700">{item.name}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
            </Card>
          </motion.div>
        ))}
        
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + menuItems.length * 0.05 }}
          onClick={handleLogout}
        >
          <Card className="p-4 flex items-center justify-between border-slate-50 hover:bg-rose-50 group transition-all cursor-pointer mt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-rose-50 rounded-lg group-hover:bg-rose-100">
                <LogOut className="w-4 h-4 text-rose-500" />
              </div>
              <span className="text-sm font-bold text-rose-500">退出登录</span>
            </div>
          </Card>
        </motion.div>
      </div>

      <div className="mt-12 text-center">
        <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
          Version 2.0.0 (B-School Edition)
        </p>
      </div>
    </div>
  );
};

export default ProfilePage;
