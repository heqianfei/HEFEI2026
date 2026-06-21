import React from 'react';
import { BookOpen, Calendar, Users } from 'lucide-react';
import { useStudyStore } from '../store/useStudyStore';
import { CourseCard } from '../components/CourseCard';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const StudentPage: React.FC = () => {
  const { courses, getCurrentClassCourses, joinRequests, allClasses } = useStudyStore();
  const navigate = useNavigate();

  // 获取已加入的班级
  const approvedClassIds = joinRequests
    .filter(r => r.status === 'approved')
    .map(r => r.classId);
  const joinedClasses = allClasses.filter(c => approvedClassIds.includes(c.id));
  const hasJoinedClass = approvedClassIds.length > 0;

  // 获取可见的课程（根据已加入的班级）
  const visibleCourses = getCurrentClassCourses();

  return (
    <div className="flex flex-col gap-6 pb-24 pt-4">
      {/* 学习概览 */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-blue-50/50 border-blue-100">
          <CardContent className="p-4 flex flex-col items-center text-center">
            <div className="p-2 bg-blue-100 rounded-xl mb-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
            </div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">我的课程</span>
            <span className="text-xl font-black text-slate-900">{visibleCourses.length} 门</span>
          </CardContent>
        </Card>
        <motion.div 
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/main/schedule')}
        >
          <Card className="bg-emerald-50/50 border-emerald-100 cursor-pointer hover:shadow-md transition-all">
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className="p-2 bg-emerald-100 rounded-xl mb-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
              </div>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">本周课程</span>
              <span className="text-xl font-black text-slate-900">5 天</span>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* 班级信息 (如果已加入班级) */}
      {hasJoinedClass && (
        <Card className="bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-100">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-3 bg-emerald-100 rounded-2xl">
              <Users className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900">已加入 {joinedClasses.length} 个班级</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {joinedClasses.map(c => c.className).join('、')}
              </p>
            </div>
            <Badge className="bg-emerald-100 text-emerald-600 border-none">
              {visibleCourses.length} 门课程
            </Badge>
          </CardContent>
        </Card>
      )}

      {/* 未加入班级提示 */}
      {!hasJoinedClass && (
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-2xl">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-slate-900">加入班级，开始学习</h3>
              <p className="text-xs text-slate-500 mt-0.5">在「我的」页面点击「找班级」，输入班级号加入老师的班级</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* 课程列表 */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
            {hasJoinedClass ? '📚 班级课程' : '📚 全部课程'}
            <Badge variant="info" className="bg-blue-100 text-blue-600 border-none">共{visibleCourses.length}门</Badge>
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {visibleCourses.map((course) => (
            <CourseCard 
              key={course.id} 
              course={course} 
              isVip={true}
              onClick={() => navigate(`/main/course/${course.id}`)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
