import React, { useState } from 'react';
import { MessageSquare, Search, Filter, CheckCircle2, RotateCcw, Upload, FileCheck, Send, Plus, Heart, X } from 'lucide-react';
import { useStudyStore } from '../store/useStudyStore';
import { HomeworkCard } from '../components/HomeworkCard';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Modal } from '../components/ui/modal';
import { toast } from 'sonner';
import { Badge } from '../components/ui/badge';
import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Homework, Post } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const CommunityPage: React.FC = () => {
  const { userRole, homeworks, posts, submitHomework, gradeHomework, addPost, toggleLike } = useStudyStore();
  const [activeTab, setActiveTab] = useState<'homework' | 'square'>('homework');
  const [selectedHomework, setSelectedHomework] = useState<Homework | null>(null);
  const [isHwModalOpen, setIsHwModalOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [postContent, setPostContent] = useState('');

  const handleHomeworkClick = (hw: Homework) => {
    setSelectedHomework(hw);
    setIsHwModalOpen(true);
    setComment(hw.teacherComment || '');
  };

  const handleSubmitHw = () => {
    if (selectedHomework) {
      submitHomework(selectedHomework.id, 'mock_file_url');
      toast.success('作业提交成功！');
      setIsHwModalOpen(false);
    }
  };

  const handleGrade = (status: 'graded' | 'redo') => {
    if (selectedHomework) {
      gradeHomework(selectedHomework.id, status, comment);
      toast.success(status === 'graded' ? '批改已通过' : '已要求重交');
      setIsHwModalOpen(false);
    }
  };

  const handleCreatePost = () => {
    if (!postContent.trim()) {
      toast.error('请输入内容');
      return;
    }
    addPost(postContent);
    toast.success('发布成功！');
    setPostContent('');
    setIsPostModalOpen(false);
  };

  const userId = userRole === 'teacher' ? 'teacher1' : 'student1';

  return (
    <div className="flex flex-col gap-6 pb-24 min-h-screen relative">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black text-slate-900">
          💬 社区
        </h2>
        <div className="flex gap-2">
          {activeTab === 'square' && (
            <Button 
              onClick={() => setIsPostModalOpen(true)}
              variant="default" 
              size="sm" 
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-full h-8 px-3 text-xs font-bold flex items-center gap-1"
            >
              <Plus className="w-3 h-3" />
              写帖子
            </Button>
          )}
          <Button variant="ghost" size="icon" className="h-9 w-9 bg-slate-50 rounded-full">
            <Search className="w-4 h-4 text-slate-500" />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-slate-100 pb-2">
        <button
          onClick={() => setActiveTab('homework')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
            activeTab === 'homework' 
              ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
              : 'bg-white text-slate-500 border border-slate-200'
          }`}
        >
          <FileCheck className="w-4 h-4" />
          作业
        </button>
        <button
          onClick={() => setActiveTab('square')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${
            activeTab === 'square' 
              ? 'bg-blue-600 text-white shadow-md shadow-blue-100' 
              : 'bg-white text-slate-500 border border-slate-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          社区广场
        </button>
      </div>

      {activeTab === 'homework' ? (
        <div className="space-y-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            <Badge className="bg-blue-600 text-white border-none px-4 py-1.5 cursor-pointer">全部</Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-500 px-4 py-1.5 cursor-pointer bg-white">进行中</Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-500 px-4 py-1.5 cursor-pointer bg-white">已完成</Badge>
            <Badge variant="outline" className="border-slate-200 text-slate-500 px-4 py-1.5 cursor-pointer bg-white">待批改</Badge>
          </div>
          <div className="space-y-4">
            {homeworks.map((hw) => (
              <HomeworkCard 
                key={hw.id} 
                homework={hw} 
                role={userRole}
                onClick={() => handleHomeworkClick(hw)}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map((post) => (
              <Card key={post.id} className="border-none shadow-sm bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10 border-2 border-slate-50">
                        <AvatarFallback className="bg-blue-50 text-blue-600 font-bold">
                          {post.author.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{post.author}</span>
                          <Badge variant="secondary" className={`text-[10px] px-1.5 py-0 h-4 ${
                            post.authorRole === 'teacher' ? 'bg-orange-50 text-orange-600 border-none' : 'bg-blue-50 text-blue-600 border-none'
                          }`}>
                            {post.authorRole === 'teacher' ? '老师' : '学生'}
                          </Badge>
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {format(new Date(post.createdAt), 'MM月dd日 HH:mm', { locale: zhCN })}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm font-bold text-slate-800 leading-relaxed">
                    {post.content}
                  </p>

                  <div className="flex items-center gap-6 pt-2 border-t border-slate-50">
                    <button 
                      onClick={() => toggleLike(post.id)}
                      className="flex items-center gap-1.5 group"
                    >
                      <motion.div
                        whileTap={{ scale: 1.4 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <Heart 
                          className={`w-4 h-4 transition-colors ${
                            post.likedBy.includes(userId) ? 'fill-red-500 text-red-500' : 'text-slate-400 group-hover:text-red-400'
                          }`} 
                        />
                      </motion.div>
                      <span className={`text-xs font-bold ${
                        post.likedBy.includes(userId) ? 'text-red-500' : 'text-slate-500'
                      }`}>
                        {post.likes}
                      </span>
                    </button>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <MessageSquare className="w-4 h-4" />
                      <span className="text-xs font-bold">{post.comments}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <MessageSquare className="w-12 h-12 mb-4 opacity-20" />
              <p className="text-sm">暂无帖子，快来发表第一条吧！</p>
            </div>
          )}
        </div>
      )}

      {/* Floating Action Button */}
      <Button
        onClick={() => setIsPostModalOpen(true)}
        className="fixed bottom-24 right-4 h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-xl shadow-blue-200 z-40 p-0"
      >
        <Plus className="w-7 h-7" />
      </Button>

      {/* Homework Detail Modal */}
      <Modal
        isOpen={isHwModalOpen}
        onClose={() => setIsHwModalOpen(false)}
        title={selectedHomework?.title || '作业详情'}
      >
        {selectedHomework && (
          <div className="space-y-6">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-1">作业要求</h4>
              <p className="text-sm text-slate-600">{selectedHomework.description}</p>
            </div>

            {userRole === 'student' ? (
              <div className="space-y-4">
                {selectedHomework.status === 'pending' || selectedHomework.status === 'redo' ? (
                  <>
                    <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center gap-3 bg-slate-50/50 hover:bg-blue-50/30 hover:border-blue-200 transition-all cursor-pointer">
                      <div className="p-3 bg-white rounded-full shadow-sm">
                        <Upload className="w-6 h-6 text-blue-600" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-slate-900">点击上传作业文件</p>
                        <p className="text-xs text-slate-400 mt-1">支持 PDF, Word, 图片等格式</p>
                      </div>
                    </div>
                    <Button onClick={handleSubmitHw} className="w-full bg-blue-600 hover:bg-blue-700 h-12 rounded-xl text-white font-bold">
                      提交作业
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8 gap-3">
                    <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-8 h-8 text-green-500" />
                    </div>
                    <p className="font-bold text-slate-900">
                      {selectedHomework.status === 'submitted' ? '作业已提交，等待批改' : '作业已完成'}
                    </p>
                  </div>
                )}
                {selectedHomework.teacherComment && (
                  <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                    <h4 className="font-bold text-orange-900 mb-1 flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" /> 老师评语
                    </h4>
                    <p className="text-sm text-orange-700">{selectedHomework.teacherComment}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                      <FileCheck className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">学生作业.pdf</p>
                      <p className="text-xs text-slate-500">2.4 MB</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-blue-600 font-bold">查看</Button>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">批改评语</label>
                  <textarea 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full min-h-[100px] p-4 bg-slate-50 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
                    placeholder="输入对作业的评价或修改建议..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button 
                    onClick={() => handleGrade('redo')}
                    variant="outline" 
                    className="h-12 border-slate-200 text-slate-600 font-bold rounded-xl flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> 打回重做
                  </Button>
                  <Button 
                    onClick={() => handleGrade('graded')}
                    className="h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> 批改通过
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Create Post Modal */}
      <Modal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        title="发布新动态"
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <textarea 
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="w-full min-h-[150px] p-4 bg-slate-50 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm font-medium"
              placeholder="分享你的学习心得或疑问..."
              autoFocus
            />
          </div>

          <div className="flex gap-3">
            <Button 
              onClick={() => setIsPostModalOpen(false)}
              variant="outline" 
              className="flex-1 h-12 border-slate-200 text-slate-600 font-bold rounded-xl"
            >
              取消
            </Button>
            <Button 
              onClick={handleCreatePost}
              className="flex-1 h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> 发布
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};