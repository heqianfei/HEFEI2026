import React, { useState } from 'react';
import { Modal } from './ui/modal';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useStudyStore } from '../store/useStudyStore';
import { toast } from 'sonner';
import { GraduationCap, Users, CheckCircle } from 'lucide-react';

interface ClassCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ClassCreationModal: React.FC<ClassCreationModalProps> = ({ isOpen, onClose }) => {
  const [className, setClassName] = useState('');
  const [classCode, setClassCode] = useState('');
  const [step, setStep] = useState<'input' | 'success'>('input');
  const { createClass } = useStudyStore();

  const handleCreate = () => {
    if (!className.trim()) {
      toast.error('请输入班级名称');
      return;
    }
    if (classCode.length < 6 || classCode.length > 8 || !/^\d+$/.test(classCode)) {
      toast.error('班级号必须是6-8位数字');
      return;
    }

    const result = createClass(className.trim(), classCode);
    if (result.success) {
      setStep('success');
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  const handleClose = () => {
    setClassName('');
    setClassCode('');
    setStep('input');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="🎓 开设班级">
      {step === 'input' ? (
        <div className="space-y-5">
          {/* 班级名称 */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">班级名称</label>
            <Input
              placeholder="例如：高一(3)班"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />
          </div>

          {/* 班级号 */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">班级号（6-8位数字）</label>
            <Input
              placeholder="请输入数字班级号"
              value={classCode}
              onChange={(e) => setClassCode(e.target.value.replace(/\D/g, '').slice(0, 8))}
              maxLength={8}
            />
            <p className="text-xs text-slate-400">学生需要输入此班级号才能加入您的班级</p>
          </div>

          {/* 创建按钮 */}
          <Button
            className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-base font-black shadow-lg shadow-blue-900/20"
            onClick={handleCreate}
          >
            <GraduationCap className="w-5 h-5 mr-2" />
            创建班级
          </Button>

          {/* 提示信息 */}
          <div className="bg-blue-50 rounded-xl p-4 space-y-2">
            <p className="text-sm font-bold text-blue-700">创建班级后，您可以：</p>
            <ul className="text-xs text-blue-600 space-y-1">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                录制课程并发布给班级学生
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                布置和批改作业
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                查看学生的学习进度
              </li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-6 py-4">
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-black text-slate-900">班级创建成功！</h3>
              <p className="text-sm text-slate-500 mt-1">您的班级号是：<span className="font-black text-blue-600">{classCode}</span></p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-400" />
              <span className="text-sm font-bold text-slate-700">{className}</span>
            </div>
            <div className="text-xs text-slate-400">
              班级号：{classCode}
            </div>
            <div className="text-xs text-slate-400">
              请将此班级号告诉学生，让他们输入班级号加入您的班级
            </div>
          </div>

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
