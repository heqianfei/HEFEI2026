import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Users, 
  CheckCircle2, 
  Copy,
  GraduationCap
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStudyStore } from '../store/useStudyStore';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { toast } from 'sonner';

const CreateClassPage: React.FC = () => {
  const navigate = useNavigate();
  const { createClass, allClasses } = useStudyStore();
  const [className, setClassName] = useState('');
  const [classCode, setClassCode] = useState('');
  const [step, setStep] = useState<'input' | 'success'>('input');
  const [createdCode, setCreatedCode] = useState('');
  const [createdName, setCreatedName] = useState('');

  const handleCreate = () => {
    if (!className.trim()) {
      toast.error('请输入班级名称');
      return;
    }
    if (classCode.length !== 6) {
      toast.error('班级号必须是6位数字');
      return;
    }

    const result = createClass(className.trim(), classCode);
    if (result.success) {
      setCreatedCode(classCode);
      setCreatedName(className);
      setStep('success');
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(createdCode);
    toast.success('班级号已复制到剪贴板');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-10">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-4 sticky top-0 z-10 border-b border-slate-100">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-slate-600" />
        </button>
        <h1 className="text-lg font-black text-slate-900">开设班级</h1>
      </div>

      <div className="px-4 py-6 space-y-6">
        {step === 'input' ? (
          <>
            {/* Intro */}
            <div className="space-y-2">
              <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
                <GraduationCap className="w-8 h-8 text-emerald-600" />
                创建您的班级
              </h2>
              <p className="text-slate-500 text-sm">设置班级名称和班级号，学生输入班级号即可加入您的班级。</p>
            </div>

            {/* Form */}
            <Card className="border-none shadow-sm">
              <CardContent className="p-4 space-y-4">
                {/* 班级名称 */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">班级名称</label>
                  <Input 
                    placeholder="例如：高一(3)班" 
                    className="h-12 rounded-xl border-slate-200 focus-visible:ring-emerald-500"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                  />
                </div>

                {/* 班级号 */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">班级号（6位数字）</label>
                  <Input 
                    placeholder="请输入6位数字班级号" 
                    className="h-12 rounded-xl border-slate-200 focus-visible:ring-emerald-500 text-center font-black tracking-[0.5em] text-lg"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    maxLength={6}
                  />
                  <p className="text-xs text-slate-400">学生需要输入此班级号才能加入</p>
                </div>

                <Button 
                  className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-lg shadow-emerald-200"
                  onClick={handleCreate}
                >
                  确认开设
                </Button>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card className="bg-emerald-50/50 border-emerald-100">
              <CardContent className="p-4 space-y-2">
                <p className="text-sm font-bold text-emerald-700">温馨提示</p>
                <ul className="text-xs text-emerald-600 space-y-1">
                  <li className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1 shrink-0" />
                    创建班级后，课程会自动发布给已加入的学生
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1 shrink-0" />
                    请将班级号告诉学生，让他们输入班级号加入
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1 shrink-0" />
                    您可以在班级管理中审批学生的加入申请
                  </li>
                </ul>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            {/* Success State */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="flex flex-col items-center py-8">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-4"
                >
                  <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                </motion.div>
                <h2 className="text-2xl font-black text-slate-900">班级创建成功！</h2>
                <p className="text-slate-500 mt-1">您的班级「{createdName}」已创建</p>
              </div>

              {/* Class Code Card */}
              <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-none text-white">
                <CardContent className="p-6 space-y-4">
                  <div className="text-center">
                    <p className="text-slate-400 text-sm mb-2">班级号</p>
                    <motion.p 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-5xl font-black tracking-[0.3em] text-emerald-400"
                    >
                      {createdCode}
                    </motion.p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-700">
                    <div>
                      <p className="text-slate-400 text-xs">班级名称</p>
                      <p className="font-bold">{createdName}</p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-900/30"
                      onClick={handleCopy}
                    >
                      <Copy className="w-4 h-4 mr-1" />
                      复制班级号
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Share Card */}
              <Card className="bg-white border-slate-100">
                <CardContent className="p-4">
                  <p className="text-sm font-bold text-slate-700 mb-3">接下来请告诉学生：</p>
                  <div className="bg-slate-50 rounded-xl p-4 space-y-2">
                    <p className="text-sm text-slate-600">1. 打开「求学」APP</p>
                    <p className="text-sm text-slate-600">2. 进入「我的」页面</p>
                    <p className="text-sm text-slate-600">3. 点击「找班级」</p>
                    <p className="text-sm text-slate-600">4. 输入班级号 <span className="font-black text-emerald-600">{createdCode}</span></p>
                  </div>
                </CardContent>
              </Card>

              <Button 
                className="w-full h-12 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                onClick={() => navigate('/main/class-manage')}
              >
                <Users className="w-5 h-5 mr-2" />
                去班级管理
              </Button>
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default CreateClassPage;
