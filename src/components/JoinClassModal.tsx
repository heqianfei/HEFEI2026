import React, { useState } from 'react';
import { Modal } from './ui/modal';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useStudyStore } from '../store/useStudyStore';
import { toast } from 'sonner';
import { Search, Users, BookOpen, Clock, CheckCircle } from 'lucide-react';
import { ClassInfo } from '../types';

interface JoinClassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinClassModal: React.FC<JoinClassModalProps> = ({ isOpen, onClose }) => {
  const [classCode, setClassCode] = useState('');
  const [foundClass, setFoundClass] = useState<ClassInfo | null>(null);
  const [step, setStep] = useState<'search' | 'confirm' | 'success'>('search');
  const { findClassByCode, applyToJoinClass } = useStudyStore();

  const handleSearch = () => {
    if (classCode.length < 6) {
      toast.error('班级号至少6位数字');
      return;
    }
    const cls = findClassByCode(classCode);
    if (cls) {
      setFoundClass(cls);
      setStep('confirm');
    } else {
      toast.error('未找到该班级，请检查班级号是否正确');
    }
  };

  const handleJoin = () => {
    const result = applyToJoinClass(classCode);
    if (result.success) {
      setStep('success');
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  const handleClose = () => {
    setClassCode('');
    setFoundClass(null);
    setStep('search');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="🔍 加入班级">
      {step === 'search' && (
        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">输入班级号</label>
            <Input
              placeholder="请输入老师提供的6-8位班级号"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
              maxLength={8}
              className="text-center text-lg font-black tracking-widest"
            />
          </div>

          <Button
            className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-base font-black shadow-lg shadow-blue-900/20"
            onClick={handleSearch}
          >
            <Search className="w-5 h-5 mr-2" />
            查找班级
          </Button>

          <div className="bg-slate-50 rounded-xl p-4 space-y-2">
            <p className="text-xs text-slate-500">
              <span className="font-bold text-slate-700">温馨提示：</span>
              请联系您的老师获取正确的班级号，输入后即可加入班级，开始学习老师发布的课程。
            </p>
          </div>
        </div>
      )}

      {step === 'confirm' && foundClass && (
        <div className="space-y-5">
          <div className="bg-blue-50 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center">
                <Users className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">{foundClass.className}</h3>
                <p className="text-sm text-slate-500">教师：{foundClass.teacherName}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-xl p-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400">课程数</p>
                  <p className="text-sm font-bold text-slate-700">{foundClass.courses.length}门</p>
                </div>
              </div>
              <div className="bg-white rounded-xl p-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <div>
                  <p className="text-xs text-slate-400">创建时间</p>
                  <p className="text-sm font-bold text-slate-700">
                    {new Date(foundClass.createdAt).toLocaleDateString('zh-CN')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-12 rounded-xl border-slate-200 font-bold"
              onClick={() => setStep('search')}
            >
              重新搜索
            </Button>
            <Button
              className="flex-1 h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black"
              onClick={handleJoin}
            >
              申请加入
            </Button>
          </div>

          <p className="text-xs text-slate-400 text-center">
            申请提交后需等待老师审核通过
          </p>
        </div>
      )}

      {step === 'success' && (
        <div className="space-y-6 py-4">
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-black text-slate-900">申请已提交！</h3>
              <p className="text-sm text-slate-500 mt-1">请等待老师审核通过</p>
            </div>
          </div>

          {foundClass && (
            <div className="bg-slate-50 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-700">{foundClass.className}</span>
                <span className="text-xs text-slate-400">教师：{foundClass.teacherName}</span>
              </div>
              <div className="text-xs text-slate-400">
                审核通过后，您就可以查看该班级的课程了
              </div>
            </div>
          )}

          <Button
            className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-base font-black"
            onClick={handleClose}
          >
            完成
          </Button>
        </div>
      )}
    </Modal>
  );
};
