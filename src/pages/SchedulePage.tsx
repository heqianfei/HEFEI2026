import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft } from 'lucide-react';
import { useStudyStore } from '../store/useStudyStore';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useNavigate } from 'react-router-dom';

const DAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const TIME_SLOTS = ['08:00', '10:00', '14:00', '16:00'];

const SchedulePage: React.FC = () => {
  const { schedule } = useStudyStore();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4 pb-24 pt-4">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <h2 className="text-xl font-black text-slate-900">📅 我的课程表</h2>
      </div>

      {/* 周选择器 */}
      <div className="bg-blue-50 p-3 rounded-2xl text-center">
        <span className="text-sm font-bold text-blue-700">2026年 春季学期 · 第16周</span>
      </div>

      {/* 课程表网格 */}
      <div className="overflow-x-auto no-scrollbar -mx-4 px-4">
        <div className="min-w-[600px]">
          {/* 表头 */}
          <div className="grid grid-cols-8 gap-1 mb-1">
            <div className="h-8" />
            {DAYS.map(day => (
              <div key={day} className="h-8 flex items-center justify-center">
                <span className="text-[10px] font-bold text-slate-500">{day}</span>
              </div>
            ))}
          </div>
          
          {/* 时间段行 */}
          {TIME_SLOTS.map(time => (
            <div key={time} className="grid grid-cols-8 gap-1 mb-1">
              <div className="h-20 flex items-start justify-center pt-1">
                <span className="text-[10px] font-bold text-slate-400">{time}</span>
              </div>
              {[1,2,3,4,5,6,7].map(day => {
                const item = schedule.find(s => s.dayOfWeek === day && s.timeSlot.startsWith(time));
                return (
                  <div key={`${day}-${time}`} className="h-20 bg-slate-50/50 rounded-lg border border-slate-100 p-1 relative">
                    {item && (
                      <div className="bg-blue-100 rounded-lg p-1 h-full flex flex-col justify-center overflow-hidden">
                        <span className="text-[9px] font-bold text-blue-700 leading-tight truncate">{item.courseName}</span>
                        <span className="text-[8px] text-blue-500 mt-0.5 truncate">{item.teacherName}</span>
                        <span className="text-[8px] text-blue-400 truncate">{item.classroom}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* 课程详情列表 */}
      <div className="space-y-2 mt-4">
        <h3 className="text-sm font-bold text-slate-700">本周课程安排</h3>
        {schedule.map(item => (
          <Card key={item.id} className="border-slate-100">
            <CardContent className="p-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-slate-900 truncate">{item.courseName}</p>
                <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-500">
                  <span>{DAYS[item.dayOfWeek - 1]}</span>
                  <span>·</span>
                  <span>{item.timeSlot}</span>
                  <span>·</span>
                  <span>{item.classroom}</span>
                </div>
              </div>
              <Badge className="bg-slate-50 text-slate-600 border-slate-200 text-[10px] shrink-0">
                {item.teacherName}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SchedulePage;
