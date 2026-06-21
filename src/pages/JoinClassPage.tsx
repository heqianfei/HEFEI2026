import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  Search, 
  Users, 
  BookOpen, 
  CheckCircle2, 
  Clock,
  XCircle
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStudyStore } from '../store/useStudyStore';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

const JoinClassPage: React.FC = () => {
  const navigate = useNavigate();
  const { findClassByCode, applyToJoinClass, joinRequests } = useStudyStore();
  const [code, setCode] = useState('');
  const [searchResult, setSearchResult] = useState<ReturnType<typeof findClassByCode>>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    if (code.length !== 6) {
      toast.error('请输入6位班级号');
      return;
    }
    const result = findClassByCode(code);
    setSearchResult(result);
    setHasSearched(true);
  };

  const handleApply = () => {
    if (searchResult) {
      const res = applyToJoinClass(searchResult.classCode);
      if (res.success) {
        toast.success(res.message);
      } else {
        toast.error(res.message);
      }
    }
  };

  const existingRequest = searchResult ? joinRequests.find(r => r.classCode === searchResult.classCode) : null;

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
        <h1 className="text-lg font-black text-slate-900">找班级</h1>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Intro */}
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
            <Users className="w-8 h-8 text-blue-600" />
            加入班级
          </h2>
          <p className="text-slate-500 text-sm">输入6位班级号，加入老师的班级，获取专属课程资料。</p>
        </div>

        {/* Search Input */}
        <Card className="border-none shadow-sm">
          <CardContent className="p-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input 
                placeholder="请输入6位班级号" 
                className="pl-10 h-12 rounded-xl border-slate-200 focus-visible:ring-blue-500"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                maxLength={6}
              />
            </div>
            <Button 
              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg shadow-blue-200"
              onClick={handleSearch}
            >
              查找班级
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <div className="h-[1px] flex-1 bg-slate-200" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">查找结果</span>
            <div className="h-[1px] flex-1 bg-slate-200" />
          </div>

          <AnimatePresence mode="wait">
            {searchResult ? (
              <motion.div
                key="result-found"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <Card className="border-blue-100 bg-white overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-blue-600" />
                          <h3 className="text-xl font-black text-slate-900">{searchResult.className}</h3>
                        </div>
                        <p className="text-slate-500 text-sm">{searchResult.teacherName} · {searchResult.courses.length}门课程</p>
                      </div>
                      <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">
                        {searchResult.classCode}
                      </Badge>
                    </div>

                    {!existingRequest ? (
                      <Button 
                        className="w-full h-11 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold border-none"
                        onClick={handleApply}
                      >
                        申请加入
                      </Button>
                    ) : existingRequest.status === 'pending' ? (
                      <div className="w-full py-3 px-4 bg-slate-50 rounded-xl flex items-center justify-center gap-2 text-slate-500 text-sm font-bold border border-slate-100">
                        <Clock className="w-4 h-4" />
                        已提交申请，等待审批...
                      </div>
                    ) : existingRequest.status === 'approved' ? (
                      <div className="w-full py-3 px-4 bg-emerald-50 rounded-xl flex items-center justify-center gap-2 text-emerald-600 text-sm font-bold border border-emerald-100">
                        <CheckCircle2 className="w-4 h-4" />
                        已加入班级，可以查看课程了
                      </div>
                    ) : (
                      <div className="w-full py-3 px-4 bg-rose-50 rounded-xl flex items-center justify-center gap-2 text-rose-600 text-sm font-bold border border-rose-100">
                        <XCircle className="w-4 h-4" />
                        申请被拒绝，请联系老师
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ) : hasSearched ? (
              <motion.div
                key="result-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-10 text-center"
              >
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <XCircle className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500 font-bold">未找到该班级，请检查班级号</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default JoinClassPage;