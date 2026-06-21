import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, GraduationCap as TeacherIcon } from 'lucide-react';
import { Card } from '../components/ui/card';

const RoleSelectPage: React.FC = () => {
  const navigate = useNavigate();

  const roles = [
    {
      id: 'teacher',
      title: '我是老师',
      description: '录制课程，布置作业，管理学生学习进度',
      icon: TeacherIcon,
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50',
      textColor: 'text-blue-600',
    },
    {
      id: 'student',
      title: '我是学生',
      description: '观看课程，完成作业，获取知识成长',
      icon: BookOpen,
      color: 'bg-indigo-500',
      lightColor: 'bg-indigo-50',
      textColor: 'text-indigo-600',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-200">
          <GraduationCap className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-2 tracking-tight">求学</h1>
        <p className="text-slate-500 font-medium">开启你的学习之旅</p>
      </motion.div>

      <div className="w-full max-w-md space-y-4">
        {roles.map((role, index) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className="p-6 cursor-pointer border-2 border-transparent hover:border-blue-500 transition-all duration-300 group overflow-hidden relative"
              onClick={() => navigate(`/login?role=${role.id}`)}
            >
              <div className="flex items-center gap-5 relative z-10">
                <div className={`w-14 h-14 ${role.lightColor} rounded-2xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <role.icon className={`w-8 h-8 ${role.textColor}`} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{role.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{role.description}</p>
                </div>
              </div>
              <div className={`absolute -right-4 -bottom-4 w-24 h-24 ${role.lightColor} opacity-50 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500`} />
            </Card>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-12 text-xs text-slate-400 text-center"
      >
        继续操作即代表您同意《用户协议》和《隐私政策》
      </motion.p>
    </div>
  );
};

export default RoleSelectPage;
