export interface Course {
  id: string;
  title: string;
  teacher: string;
  duration: number; // 小时
  isLocked: boolean;
  thumbnail?: string; // 用纯色背景+文字替代
  status?: 'published' | 'draft';
  videoUrl?: string; // 课程视频地址（Blob URL 或上传文件 URL）
  classId?: string; // 所属班级ID（未设置则对所有学生可见）
}

export interface Homework {
  id: string;
  title: string;
  description: string;
  deadline: string; // ISO date string
  status: 'pending' | 'submitted' | 'graded' | 'redo';
  studentName?: string;
  attachments?: string[];
  hasRedDot?: boolean; // 学生端是否有红点通知
  teacherComment?: string;
}

export interface Notification {
  id: string;
  type: 'redo' | 'graded' | 'new_homework';
  message: string;
  read: boolean;
}

export type UserRole = 'teacher' | 'student';

export interface WrongNote {
  id: string;
  subject: string;
  question: string;
  correctAnswer: string;
  wrongAnswer: string;
  date: string; // ISO date
}

export interface ClassInfo {
  id: string;
  className: string;
  classCode: string; // 6位数字班级号
  teacherId: string;
  teacherName: string;
  courses: string[]; // 课程ID列表
  createdAt: string; // ISO date
}

export interface JoinRequest {
  id: string;
  classId: string;
  classCode: string;
  className: string;
  studentName: string;
  studentRole: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  teacherName?: string;
}

export interface ScheduleItem {
  id: string;
  courseName: string;
  teacherName: string;
  dayOfWeek: number; // 1-7, 周一~周日
  timeSlot: string; // "08:00-09:40"
  classroom: string;
}

export interface Post {
  id: string;
  author: string;
  authorRole: 'teacher' | 'student';
  content: string;
  likes: number;
  likedBy: string[]; // 已点赞的用户ID列表
  createdAt: string; // ISO date
  comments: number; // 评论数（模拟，不做评论功能）
}
