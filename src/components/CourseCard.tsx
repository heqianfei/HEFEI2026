import React from 'react';
import { Lock, Play, Clock, User } from 'lucide-react';
import { Course } from '../types';
import { Card, CardContent } from './ui/card';
import { cn } from '../lib/utils';
import { Badge } from './ui/badge';

interface CourseCardProps {
  course: Course;
  isVip: boolean;
  onClick?: () => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, isVip, onClick }) => {
  const isLocked = course.isLocked && !isVip;

  return (
    <Card 
      className={cn(
        "overflow-hidden transition-all duration-300 group cursor-pointer border-slate-100 hover:border-blue-200 hover:shadow-md active:scale-95",
        isLocked && "opacity-80"
      )}
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center overflow-hidden">
        {/* Abstract pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-24 h-24 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-400 rounded-full translate-x-1/4 translate-y-1/4" />
        </div>
        
        <span className="text-white font-bold text-center px-4 z-10 text-sm">
          {course.title}
        </span>

        {isLocked ? (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center transition-all duration-300 group-hover:backdrop-blur-none">
            <div className="bg-white/90 p-2.5 rounded-full shadow-lg">
              <Lock className="w-5 h-5 text-slate-800" />
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300 flex items-center justify-center">
            <div className="bg-white/90 p-2.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">
              <Play className="w-5 h-5 text-blue-600 fill-blue-600" />
            </div>
          </div>
        )}
      </div>
      <CardContent className="p-3 space-y-2">
        <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{course.title}</h4>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-[10px] text-slate-500">
            <User className="w-3 h-3" />
            <span>{course.teacher}</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-500">
            <Clock className="w-3 h-3" />
            <span>{course.duration}h</span>
          </div>
        </div>
        {course.status === 'published' && (
          <Badge variant="success" className="h-4 text-[9px] px-1.5 font-normal">已发布</Badge>
        )}
      </CardContent>
    </Card>
  );
};
