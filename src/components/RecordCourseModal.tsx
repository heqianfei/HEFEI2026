import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Clock, Upload, Camera, StopCircle, RotateCcw, CheckCircle, GraduationCap, Users } from 'lucide-react';
import { Modal } from './ui/modal';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useStudyStore } from '../store/useStudyStore';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

interface RecordCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Tab = 'record' | 'upload';
type RecordStatus = 'idle' | 'recording' | 'preview';

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export const RecordCourseModal: React.FC<RecordCourseModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [tab, setTab] = useState<Tab>('record');
  const [recordStatus, setRecordStatus] = useState<RecordStatus>('idle');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [duration, setDuration] = useState<1 | 2>(1);
  const [elapsed, setElapsed] = useState(0);
  const [selectedClassId, setSelectedClassId] = useState<string>('');

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { recordCourse, allClasses } = useStudyStore();

  // 获取老师已开设的班级
  const teacherClasses = allClasses;

  const cleanupStream = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    mediaRecorderRef.current = null;
  }, []);

  // 关闭弹窗时彻底重置状态
  useEffect(() => {
    if (!isOpen) {
      cleanupStream();
      setTitle('');
      setTab('record');
      setRecordStatus('idle');
      setVideoUrl(null);
      setElapsed(0);
      setDuration(1);
      setSelectedClassId('');
    }
  }, [isOpen, cleanupStream]);

  const startRecording = async () => {
    resetRecording();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => {});
      }

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        setRecordStatus('preview');
        if (videoRef.current) {
          videoRef.current.srcObject = null;
        }
      };

      mediaRecorder.start();
      setRecordStatus('recording');
      setElapsed(0);
      timerRef.current = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      toast.error('无法访问摄像头/麦克风，请检查浏览器权限设置');
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    cleanupStream();
  };

  const resetRecording = () => {
    cleanupStream();
    setVideoUrl(null);
    setRecordStatus('idle');
    setElapsed(0);
    if (videoRef.current) {
      videoRef.current.src = '';
      videoRef.current.srcObject = null;
      videoRef.current.controls = false;
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
  };

  const handlePublish = () => {
    if (!title.trim()) {
      toast.error('请输入课程名称');
      return;
    }
    if (!videoUrl) {
      toast.error('请先录制或上传视频');
      return;
    }
    if (teacherClasses.length > 0 && !selectedClassId) {
      toast.error('请选择要发布的班级');
      return;
    }
    const result = recordCourse(title.trim(), duration, videoUrl, selectedClassId || undefined);
    if (result.success) {
      toast.success(result.message);
      onClose();
    } else {
      toast.error(result.message);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="🎬 录制新课程">
      <div className="space-y-5 max-h-[70vh] overflow-y-auto pr-1">
        {/* 课程名称 */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">课程名称</label>
          <Input
            placeholder="例如：高等数学·第一章"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* 班级选择 */}
        {teacherClasses.length > 0 && (
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-emerald-600" />
              发布到班级
            </label>
            <div className="grid grid-cols-2 gap-2">
              {teacherClasses.map((cls) => (
                <button
                  key={cls.id}
                  className={cn(
                    'h-14 flex items-center gap-2 px-3 rounded-xl border-2 transition-all text-left',
                    selectedClassId === cls.id
                      ? 'border-emerald-300 bg-emerald-50'
                      : 'border-slate-100 bg-white hover:border-slate-200'
                  )}
                  onClick={() => setSelectedClassId(cls.id)}
                >
                  <Users className={cn('w-4 h-4 shrink-0', selectedClassId === cls.id ? 'text-emerald-600' : 'text-slate-400')} />
                  <div className="min-w-0">
                    <p className={cn('text-sm font-bold truncate', selectedClassId === cls.id ? 'text-emerald-700' : 'text-slate-700')}>
                      {cls.className}
                    </p>
                    <p className="text-[10px] text-slate-400">班级号：{cls.classCode}</p>
                  </div>
                </button>
              ))}
            </div>
            {teacherClasses.length === 0 && (
              <p className="text-sm text-slate-500 bg-slate-50 rounded-xl p-3">
                您还没有开设班级，请在「开设班级」页面先创建班级
              </p>
            )}
          </div>
        )}

        {/* Tab 切换 */}
        <div className="flex bg-slate-100 rounded-xl p-1">
          <button
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-bold rounded-lg transition-all',
              tab === 'record' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            )}
            onClick={() => {
              setTab('record');
              if (videoUrl && tab === 'upload') {
                // 切换时保留 videoUrl，但如果用户想重新来可以手动重置
              }
            }}
          >
            <Camera className="w-4 h-4" />
            实时录制
          </button>
          <button
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-bold rounded-lg transition-all',
              tab === 'upload' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            )}
            onClick={() => setTab('upload')}
          >
            <Upload className="w-4 h-4" />
            本地上传
          </button>
        </div>

        {/* 视频区域 */}
        <div className="space-y-3">
          {tab === 'record' ? (
            <div className="space-y-3">
              <div className="relative w-full aspect-video bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={videoUrl || undefined}
                  className={cn('w-full h-full object-cover', recordStatus === 'idle' && !videoUrl && 'hidden')}
                  playsInline
                  muted={recordStatus === 'recording'}
                  controls={recordStatus === 'preview'}
                />
                {recordStatus === 'idle' && !videoUrl && (
                  <div className="flex flex-col items-center text-slate-500 gap-2">
                    <Camera className="w-10 h-10 opacity-30" />
                    <span className="text-xs">点击开始录制，将调用摄像头</span>
                  </div>
                )}
                {recordStatus === 'recording' && (
                  <div className="absolute top-3 left-3 flex items-center gap-2 bg-red-600/90 text-white px-3 py-1 rounded-full text-xs font-bold">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
                    录制中 {formatTime(elapsed)}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center gap-3">
                {recordStatus === 'idle' && (
                  <Button className="rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold" onClick={startRecording}>
                    <Camera className="w-4 h-4 mr-1.5" />
                    开始录制
                  </Button>
                )}
                {recordStatus === 'recording' && (
                  <Button variant="destructive" className="rounded-xl font-bold" onClick={stopRecording}>
                    <StopCircle className="w-4 h-4 mr-1.5" />
                    停止录制
                  </Button>
                )}
                {recordStatus === 'preview' && (
                  <Button variant="outline" className="rounded-xl font-bold border-slate-200" onClick={resetRecording}>
                    <RotateCcw className="w-4 h-4 mr-1.5" />
                    重新录制
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="relative w-full aspect-video bg-slate-50 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-dashed border-slate-200">
                {videoUrl ? (
                  <video
                    src={videoUrl}
                    className="w-full h-full object-cover"
                    playsInline
                    controls
                  />
                ) : (
                  <div className="flex flex-col items-center text-slate-400 gap-2">
                    <Upload className="w-10 h-10 opacity-30" />
                    <span className="text-xs">点击上传已录制好的视频</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center gap-3">
                <input
                  type="file"
                  accept="video/*"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={handleFileChange}
                />
                <Button
                  variant="outline"
                  className="rounded-xl font-bold border-slate-200"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-4 h-4 mr-1.5" />
                  {videoUrl ? '重新上传' : '选择视频'}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* 时长选择 */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-700">选择课程时长</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              className={cn(
                'h-16 flex flex-col items-center justify-center gap-0.5 rounded-xl border-2 transition-all',
                duration === 1
                  ? 'border-blue-200 bg-blue-50/50 text-blue-700'
                  : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
              )}
              onClick={() => setDuration(1)}
            >
              <div className="flex items-center gap-1.5 text-sm font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>1 小时</span>
              </div>
              <span className="text-[10px] text-slate-400 font-normal">标准时长</span>
            </button>
            <button
              className={cn(
                'h-16 flex flex-col items-center justify-center gap-0.5 rounded-xl border-2 transition-all',
                duration === 2
                  ? 'border-blue-200 bg-blue-50/50 text-blue-700'
                  : 'border-slate-100 bg-white text-slate-600 hover:border-slate-200'
              )}
              onClick={() => setDuration(2)}
            >
              <div className="flex items-center gap-1.5 text-sm font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>2 小时</span>
              </div>
              <span className="text-[10px] text-slate-400 font-normal">深度讲解</span>
            </button>
          </div>
        </div>

        {/* 发布 */}
        <Button
          className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-base font-black shadow-lg shadow-blue-900/20"
          onClick={handlePublish}
          disabled={!videoUrl}
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          {videoUrl ? '确认发布课程' : '请先完成视频录制或上传'}
        </Button>

        <p className="text-[11px] text-slate-400 text-center">
          课程发布后将自动同步到学生端课程列表
        </p>
      </div>
    </Modal>
  );
};
