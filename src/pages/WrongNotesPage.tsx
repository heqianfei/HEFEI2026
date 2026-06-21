import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, XCircle, ArrowLeft } from 'lucide-react';
import { useStudyStore } from '../store/useStudyStore';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useNavigate } from 'react-router-dom';

const WrongNotesPage: React.FC = () => {
  const { wrongNotes } = useStudyStore();
  const navigate = useNavigate();

  const subjectColors: Record<string, string> = {
    '数学': 'bg-blue-50 text-blue-600 border-blue-200',
    '英语': 'bg-green-50 text-green-600 border-green-200',
    '物理': 'bg-purple-50 text-purple-600 border-purple-200',
    '化学': 'bg-orange-50 text-orange-600 border-orange-200',
  };

  return (
    <div className="flex flex-col gap-4 pb-24 pt-4">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </button>
        <h2 className="text-xl font-black text-slate-900">📝 我的错题本</h2>
      </div>

      {wrongNotes.length === 0 ? (
        <div className="py-20 flex flex-col items-center justify-center text-slate-400">
          <CheckCircle2 className="w-16 h-16 mb-4 opacity-30" />
          <p className="font-bold">暂无错题记录</p>
          <p className="text-xs mt-1">继续加油，你是最棒的！</p>
        </div>
      ) : (
        <div className="space-y-3">
          {wrongNotes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-slate-100 overflow-hidden">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge className={`px-2 py-0.5 text-[10px] font-bold border ${subjectColors[note.subject] || 'bg-slate-50 text-slate-600'}`}>
                        {note.subject}
                      </Badge>
                      <span className="text-[10px] text-slate-400">{note.date}</span>
                    </div>
                    <AlertCircle className="w-4 h-4 text-rose-400" />
                  </div>
                  
                  <p className="text-sm font-bold text-slate-900">{note.question}</p>
                  
                  <div className="flex items-start gap-3 text-xs">
                    <div className="flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span className="text-slate-500">你的答案：</span>
                      <span className="text-rose-600 font-bold line-through">{note.wrongAnswer}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    <span className="text-slate-500">正确答案：</span>
                    <span className="text-emerald-600 font-bold">{note.correctAnswer}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WrongNotesPage;
