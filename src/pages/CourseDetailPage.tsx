import React from 'react';
import { ArrowLeft, Play, Clock, User, GraduationCap } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStudyStore } from '../store/useStudyStore';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { courses, allClasses } = useStudyStore();

  const course = courses.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <p className="text-slate-500">课程不存在</p>
        <Button onClick={() => navigate(-1)} variant="outline">
          返回
        </Button>
      </div>
    );
  }

  const classInfo = course.classId ? allClasses.find(c => c.id === course.classId) : null;

  return (
    <div className="space-y-5 pb-8">
      {/* 返回按钮 */}
      <div className="flex items-center gap-3">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <h1 className="text-lg font-bold text-slate-900 line-clamp-1">{course.title}</h1>
      </div>

      {/* 视频播放区域 */}
      <div className="relative w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center">
        {course.videoUrl ? (
          <video
            src={course.videoUrl}
            className="w-full h-full object-contain"
            controls
            playsInline
          />
        ) : (
          <div className="flex flex-col items-center text-slate-400 gap-3">
            <div className="p-4 bg-slate-800 rounded-full">
              <Play className="w-10 h-10" />
            </div>
            <p className="text-sm">暂无视频内容</p>
          </div>
        )}
      </div>

      {/* 课程信息 */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <h2 className="text-xl font-bold text-slate-900">{course.title}</h2>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <User className="w-4 h-4 text-slate-400" />
              <span>{course.teacher}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <Clock className="w-4 h-4 text-slate-400" />
              <span>{course.duration} 小时</span>
            </div>
            {course.status === 'published' && (
              <Badge variant="success" className="bg-green-100 text-green-600 border-none">已发布</Badge>
            )}
          </div>

          {classInfo && (
            <div className="flex items-center gap-2 p-3 bg-emerald-50 rounded-xl">
              <GraduationCap className="w-5 h-5 text-emerald-600" />
              <div>
                <p className="text-sm font-bold text-emerald-700">{classInfo.className}</p>
                <p className="text-xs text-emerald-600">班级课程</p>
              </div>
            </div>
          )}

          {course.videoUrl && (
            <div className="pt-2">
              <p className="text-sm text-slate-500 flex items-center gap-1.5">
                <Play className="w-4 h-4" />
                点击上方视频播放器开始观看课程
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 提示信息 */}
      {!course.videoUrl && (
        <Card className="bg-amber-50 border-amber-100">
          <CardContent className="p-4">
            <p className="text-sm text-amber-700">
              该课程暂无视频内容。老师正在录制中，请耐心等待...
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CourseDetailPage;
