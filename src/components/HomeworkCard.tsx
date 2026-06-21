import React from 'react';
import { Calendar, CheckCircle2, Clock, AlertCircle, RotateCcw, FileText } from 'lucide-react';
import { Homework } from '../types';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';
import { format, formatDistanceToNow } from 'date-fns';
import { zhCN } from 'date-fns/locale';

interface HomeworkCardProps {
  homework: Homework;
  onClick?: () => void;
  role: 'teacher' | 'student';
}

export const HomeworkCard: React.FC<HomeworkCardProps> = ({ homework, onClick, role }) => {
  const statusConfig = {
    pending: { label: '待提交', icon: Clock, color: 'bg-slate-100 text-slate-600', badge: 'secondary' },
    submitted: { label: role === 'student' ? '已提交' : '待批改', icon: CheckCircle2, color: 'bg-blue-100 text-blue-600', badge: 'info' },
    graded: { label: '已批改', icon: CheckCircle2, color: 'bg-emerald-100 text-emerald-600', badge: 'success' },
    redo: { label: '需重交', icon: RotateCcw, color: 'bg-red-100 text-red-600', badge: 'destructive' },
  };

  const config = statusConfig[homework.status];
  const deadlineDate = new Date(homework.deadline);
  const isOverdue = deadlineDate < new Date() && homework.status === 'pending';

  return (
    <Card 
      className={cn(
        "relative overflow-hidden border-slate-100 transition-all hover:border-blue-200 hover:shadow-md cursor-pointer active:scale-[0.98]",
        homework.status === 'redo' && homework.hasRedDot && "border-red-200 bg-red-50/30"
      )}
      onClick={onClick}
    >
      {homework.hasRedDot && (
        <div className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
      )}
      
      <CardContent className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h4 className="font-bold text-slate-900">{homework.title}</h4>
            <p className="text-xs text-slate-500 line-clamp-1">{homework.description}</p>
          </div>
          <Badge variant={config.badge as any} className="shrink-0">
            <config.icon className="w-3 h-3 mr-1" />
            {config.label}
          </Badge>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <Calendar className="w-3.5 h-3.5" />
            <span>截止: {format(deadlineDate, 'MM-dd HH:mm')}</span>
            <span className={cn(
              "ml-1 font-medium",
              isOverdue ? "text-red-500" : "text-slate-400"
            )}>
              ({formatDistanceToNow(deadlineDate, { addSuffix: true, locale: zhCN })})
            </span>
          </div>
          
          {role === 'teacher' && (
            <div className="text-[11px] font-bold text-blue-600">
               {homework.status === 'submitted' ? '需批改' : '查看详情'}
            </div>
          )}
        </div>

        {homework.status === 'redo' && homework.teacherComment && (
          <div className="mt-2 p-2 bg-red-50 rounded-lg border border-red-100">
            <p className="text-[10px] text-red-600 font-medium flex items-start gap-1">
              <AlertCircle className="w-3 h-3 mt-0.5 shrink-0" />
              老师批注: {homework.teacherComment}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
