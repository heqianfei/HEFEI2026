import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, GraduationCap, MessageSquare, UserCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useStudyStore } from '../store/useStudyStore';

export const TabBar: React.FC = () => {
  const { certifiedRole } = useStudyStore();

  const teacherTabs = [
    {
      path: '/main/teach',
      label: '教学',
      icon: GraduationCap,
    },
    {
      path: '/main/community',
      label: '社区',
      icon: MessageSquare,
    },
    {
      path: '/main/profile',
      label: '我的',
      icon: UserCircle,
    }
  ];

  const studentTabs = [
    {
      path: '/main/learn',
      label: '学习',
      icon: BookOpen,
    },
    {
      path: '/main/community',
      label: '社区',
      icon: MessageSquare,
    },
    {
      path: '/main/profile',
      label: '我的',
      icon: UserCircle,
    }
  ];

  const tabs = certifiedRole === 'teacher' ? teacherTabs : studentTabs;

  return (
    <div className="bg-white/80 backdrop-blur-lg border-t border-slate-100 px-6 pb-6 pt-2 shrink-0">
      <div className="flex items-center justify-between">
        {tabs.map((tab) => (
          <NavLink
            key={tab.path}
            to={tab.path}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center gap-1 transition-all duration-200",
                isActive ? "text-[#2563EB]" : "text-slate-400 hover:text-slate-600"
              )
            }
          >
            {({ isActive }) => (
              <>
                <div className={cn(
                  "p-2 rounded-2xl transition-all duration-300",
                  isActive ? "bg-blue-50" : "bg-transparent"
                )}>
                  <tab.icon className={cn("w-6 h-6", isActive ? "stroke-[2.5px]" : "stroke-[1.5px]")} />
                </div>
                <span className="text-[10px] font-bold tracking-wider">{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </div>
  );
};
