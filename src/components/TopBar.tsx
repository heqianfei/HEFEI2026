import React from 'react';
import { UserCircle2, School } from 'lucide-react';
import { useStudyStore } from '../store/useStudyStore';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

export const TopBar: React.FC = () => {
  const { certifiedRole } = useStudyStore();

  return (
    <div className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-lg border-b border-slate-100 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border-2 border-blue-100">
            <AvatarFallback className="bg-blue-50 text-blue-600">
              <UserCircle2 className="w-6 h-6" />
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-900">
              {certifiedRole === 'teacher' ? '求学老师' : '求学同学'}
            </span>
            <div className="flex items-center gap-1.5">
              <Badge variant="info" className="px-1.5 py-0 h-4 text-[10px] bg-blue-50 text-blue-600 border-blue-100">
                Lvl 12
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <School className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-bold text-slate-500">某某中学</span>
        </div>
      </div>
    </div>
  );
};
