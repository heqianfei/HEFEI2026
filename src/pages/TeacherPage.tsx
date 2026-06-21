import React, { useState } from 'react';
import { Video, Plus, BarChart3, Users, BookMarked, ChevronRight, GraduationCap } from 'lucide-react';
import { useStudyStore } from '../store/useStudyStore';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { RecordCourseModal } from '../components/RecordCourseModal';
import { Badge } from '../components/ui/badge';
import { useNavigate } from 'react-router-dom';

export const TeacherPage: React.FC = () => {
  const { courses } = useStudyStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const teacherCourses = courses.filter(c => c.teacher === '我' || c.teacher === '张老师'); // Simulate my courses

  return (
    <div className="flex flex-col gap-6 pb-24">
      {/* Teacher Hero */}
      <Card className="bg-slate-900 text-white border-none overflow-hidden relative">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Video className="w-32 h-32" />
        </div>
        <CardContent className="p-8 relative z-10 flex flex-col items-center text-center">
          <h2 className="text-2xl font-black mb-2">🎓 教学中心</h2>
          <p className="text-slate-400 text-sm mb-6 max-w-[240px]">
            录制高质量课程，提升教学影响力。
          </p>
          
          <div className="flex items-center gap-6 mb-8">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-blue-400">{teacherCourses.length}</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase">已录课程</span>
            </div>
            <div className="w-[1px] h-8 bg-slate-800" />
            <div className="flex flex-col items-center">
              <span className="text-2xl font-black text-emerald-400">1,248</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase">总学员数</span>
            </div>
          </div>

          <Button 
            className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-500 text-lg font-black shadow-xl shadow-blue-900/40"
            onClick={() => setIsModalOpen(true)}
          >
            <Plus className="mr-2 w-6 h-6" /> 录制新课程
          </Button>
        </CardContent>
      </Card>

      {/* Class Creation Entry */}
      <Card 
        className="border-emerald-100 bg-emerald-50/30 cursor-pointer hover:shadow-md transition-all"
        onClick={() => navigate('/main/create-class')}
      >
        <CardContent className="p-4 flex items-center gap-4">
          <div className="p-3 bg-emerald-100 rounded-2xl">
            <GraduationCap className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900">开设班级</h3>
            <p className="text-xs text-slate-500">创建班级，发布课程给学生</p>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </CardContent>
      </Card>

      {/* Class Management Entry */}
      <Card 
        className="border-blue-100 bg-blue-50/30 cursor-pointer hover:shadow-md transition-all"
        onClick={() => navigate('/main/class-manage')}
      >
        <CardContent className="p-4 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-2xl">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-slate-900">班级管理</h3>
            <p className="text-xs text-slate-500">管理班级和加入申请</p>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-slate-100">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-xl">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 font-bold">活跃学员</span>
              <span className="text-lg font-black text-slate-900">856</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border-slate-100">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="p-2 bg-emerald-50 rounded-xl">
              <BarChart3 className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 font-bold">课程评分</span>
              <span className="text-lg font-black text-slate-900">4.9</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Courses List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-slate-900">录制历史</h3>
          <Badge variant="outline" className="border-slate-200 text-slate-500">全部历史</Badge>
        </div>

        <div className="space-y-3">
          {teacherCourses.length > 0 ? (
            teacherCourses.map((course) => (
              <Card 
                key={course.id} 
                className="border-slate-100 hover:border-blue-100 transition-all cursor-pointer"
                onClick={() => navigate(`/main/course/${course.id}`)}
              >
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
                      <Video className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-900 text-sm">{course.title}</span>
                      <span className="text-[11px] text-slate-500">
                        {course.duration}小时 · 已发布
                        {course.videoUrl && (
                          <span className="ml-1 text-blue-500 font-bold">· 含视频</span>
                        )}
                      </span>
                    </div>
                  </div>
                  <Badge variant="info" className="bg-emerald-50 text-emerald-600 border-none">在线</Badge>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400">
              <BookMarked className="w-12 h-12 mb-2 opacity-20" />
              <p className="text-sm font-bold">暂无录制课程</p>
            </div>
          )}
        </div>
      </div>

      <RecordCourseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};
