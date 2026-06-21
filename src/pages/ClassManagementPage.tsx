import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Users, 
  Plus, 
  Check, 
  X, 
  BookOpen,
  UserCheck,
  Inbox
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStudyStore } from '../store/useStudyStore';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';

const ClassManagementPage: React.FC = () => {
  const navigate = useNavigate();
  const { 
    allClasses, 
    joinRequests, 
    createClass, 
    approveJoinRequest, 
    rejectJoinRequest 
  } = useStudyStore();
  
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newClassName, setNewClassName] = useState('');
  const [newClassCode, setNewClassCode] = useState('');

  // 模拟当前老师的班级
  const myClasses = allClasses.filter(c => c.teacherName === '张老师');
  const pendingRequests = joinRequests.filter(r => r.status === 'pending');
  const approvedMembers = joinRequests.filter(r => r.status === 'approved');

  const handleCreateClass = () => {
    if (!newClassName || newClassCode.length !== 6) {
      toast.error('请填写完整信息（班级号需6位）');
      return;
    }
    const res = createClass(newClassName, newClassCode);
    if (res.success) {
      toast.success(res.message);
      setShowCreateModal(false);
      setNewClassName('');
      setNewClassCode('');
    } else {
      toast.error(res.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-20">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 sticky top-0 z-10 border-b border-slate-100">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-slate-600" />
        </button>
        <h1 className="text-lg font-black text-slate-900">班级管理</h1>
      </div>

      <div className="px-4 py-6 space-y-8">
        {/* Classes Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              已开设的班级
            </h2>
            {myClasses.length === 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-blue-600 font-bold"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus className="w-4 h-4 mr-1" /> 开设新班级
              </Button>
            )}
          </div>

          <div className="space-y-3">
            {myClasses.length > 0 ? (
              myClasses.map((cls) => (
                <Card key={cls.id} className="border-none shadow-sm bg-white">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h3 className="font-black text-slate-900 text-lg">{cls.className}</h3>
                        <div className="flex items-center gap-3 text-sm text-slate-500">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" /> {approvedMembers.length} 成员
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5" /> {cls.courses.length} 课程
                          </span>
                        </div>
                      </div>
                      <Badge className="bg-blue-600 text-white border-none font-mono">
                        {cls.classCode}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <div className="py-10 bg-white rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center px-6">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mb-3">
                  <Plus className="w-6 h-6 text-blue-600" />
                </div>
                <p className="text-slate-500 text-sm font-bold mb-4">你还没有开设任何班级</p>
                <Button 
                  className="rounded-xl bg-blue-600 hover:bg-blue-700 px-8"
                  onClick={() => setShowCreateModal(true)}
                >
                  立即开设班级
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Requests Section */}
        <section className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Inbox className="w-5 h-5 text-amber-500" />
              加入申请
              {pendingRequests.length > 0 && (
                <Badge variant="destructive" className="ml-1 px-1.5 py-0 h-5 min-w-5 flex items-center justify-center rounded-full text-[10px]">
                  {pendingRequests.length}
                </Badge>
              )}
            </h2>
          </div>

          <div className="space-y-3">
            {pendingRequests.length > 0 ? (
              pendingRequests.map((req) => (
                <motion.div
                  key={req.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <Card className="border-none shadow-sm bg-white">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold">
                          {req.studentName[0]}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-900">{req.studentName}</span>
                          <span className="text-xs text-slate-500">申请加入：{req.className}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          className="h-8 w-8 p-0 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-none"
                          onClick={() => approveJoinRequest(req.id)}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          className="h-8 w-8 p-0 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 border-none"
                          onClick={() => rejectJoinRequest(req.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="py-8 text-center text-slate-400 text-sm">
                📭 暂无新的加入申请
              </div>
            )}
          </div>
        </section>

        {/* Members Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-emerald-500" />
              已通过成员
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-4 divide-y divide-slate-100">
            {approvedMembers.length > 0 ? (
              approvedMembers.map((member) => (
                <div key={member.id} className="py-3 flex items-center justify-between first:pt-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 text-xs font-bold">
                      {member.studentName[0]}
                    </div>
                    <span className="text-sm font-medium text-slate-700">{member.studentName}</span>
                  </div>
                  <Badge variant="outline" className="text-emerald-600 border-emerald-100 bg-emerald-50 text-[10px]">
                    已加入
                  </Badge>
                </div>
              ))
            ) : (
              <div className="py-4 text-center text-slate-400 text-xs">
                暂无正式成员
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Create Class Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setShowCreateModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 w-full max-w-sm relative z-10 shadow-2xl"
            >
              <h3 className="text-xl font-black text-slate-900 mb-6 text-center">开设新班级</h3>
              
              <div className="space-y-4 mb-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 ml-1">班级名称</label>
                  <Input 
                    placeholder="如：高一(3)班" 
                    className="h-12 rounded-xl border-slate-200 focus-visible:ring-blue-500"
                    value={newClassName}
                    onChange={(e) => setNewClassName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-600 ml-1">6位班级号</label>
                  <Input 
                    placeholder="请输入6位数字" 
                    className="h-12 rounded-xl border-slate-200 focus-visible:ring-blue-500 font-mono"
                    value={newClassCode}
                    onChange={(e) => setNewClassCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                  />
                  <p className="text-[10px] text-slate-400 ml-1">学生通过此号码搜索并申请加入</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button 
                  variant="outline" 
                  className="h-12 rounded-xl border-slate-200 text-slate-600 font-bold"
                  onClick={() => setShowCreateModal(false)}
                >
                  取消
                </Button>
                <Button 
                  className="h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-200"
                  onClick={handleCreateClass}
                >
                  立即创建
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ClassManagementPage;