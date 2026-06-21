import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Course, Homework, Notification, UserRole, WrongNote, ScheduleItem, ClassInfo, JoinRequest, Post } from '../types';

interface StudyState {
  userRole: UserRole;
  isCertified: boolean;
  certifiedRole: UserRole | null;
  courses: Course[];
  homeworks: Homework[];
  notifications: Notification[];
  wrongNotes: WrongNote[];
  schedule: ScheduleItem[];
  allClasses: ClassInfo[];
  joinRequests: JoinRequest[];
  currentClassId: string | null;
  isApprovedForClass: boolean;
  posts: Post[];
  
  // Methods
  recordCourse: (title: string, duration: 1 | 2, videoUrl?: string, classId?: string) => { success: boolean; message: string };
  switchRole: (role: UserRole) => void;
  certifyRole: (role: UserRole | null) => void;
  submitHomework: (homeworkId: string, fileUrl: string) => void;
  gradeHomework: (homeworkId: string, status: 'graded' | 'redo', comment?: string) => void;
  markNotificationRead: (id: string) => void;
  getCurrentClassCourses: () => Course[];

  // Class Methods
  createClass: (className: string, classCode: string) => { success: boolean; message: string };
  findClassByCode: (code: string) => ClassInfo | null;
  applyToJoinClass: (classCode: string) => { success: boolean; message: string };
  approveJoinRequest: (requestId: string) => void;
  rejectJoinRequest: (requestId: string) => void;
  getPendingRequests: () => JoinRequest[];
  getTeacherCourses: () => Course[];

  // Post Methods
  addPost: (content: string) => void;
  toggleLike: (postId: string) => void;
}

const initialCourses: Course[] = [
  { id: '1', title: '高等数学·微积分入门', teacher: '张老师', duration: 2, isLocked: false },
  { id: '2', title: '英语口语900句', teacher: '李老师', duration: 1, isLocked: false },
  { id: '3', title: 'Python编程基础', teacher: '王老师', duration: 2, isLocked: false },
  { id: '4', title: '思维导图学习法', teacher: '免费试听课', duration: 1, isLocked: false },
  { id: '5', title: '时间管理技巧', teacher: '免费试听课', duration: 1, isLocked: false },
  { id: '6', title: '古文观止精读', teacher: '赵老师', duration: 2, isLocked: false },
];

const initialHomeworks: Homework[] = [
  { id: 'h1', title: '第三章课后习题', description: '完成P45页练习题', deadline: '2026-06-17T18:00:00', status: 'pending' },
  { id: 'h2', title: '英语口语录音作业', description: '录制一段自我介绍', deadline: '2026-06-18T12:00:00', status: 'redo', hasRedDot: true, teacherComment: '发音需要再清晰一点，请重录。' },
  { id: 'h3', title: 'Python小项目：计算器', description: '实现基础加减乘除', deadline: '2026-06-19T23:59:59', status: 'submitted' },
  { id: 'h4', title: '文言文翻译练习', description: '翻译《出师表》第一段', deadline: '2026-06-23T20:00:00', status: 'pending' },
];

const initialWrongNotes: WrongNote[] = [
  { id: 'wn1', subject: '数学', question: '已知函数 f(x)=x²+2x+1，求 f(3) 的值', correctAnswer: '16', wrongAnswer: '14', date: '2026-06-10' },
  { id: 'wn2', subject: '英语', question: '请写出"important"的比较级', correctAnswer: 'more important', wrongAnswer: 'importanter', date: '2026-06-12' },
  { id: 'wn3', subject: '数学', question: '三角形内角和为多少度？', correctAnswer: '180°', wrongAnswer: '360°', date: '2026-06-13' },
  { id: 'wn4', subject: '物理', question: '自由落体运动中，重力加速度g的值约为？', correctAnswer: '9.8 m/s²', wrongAnswer: '10 m/s²', date: '2026-06-14' },
];

const initialSchedule: ScheduleItem[] = [
  { id: 's1', courseName: '高等数学', teacherName: '张老师', dayOfWeek: 1, timeSlot: '08:00-09:40', classroom: 'A101' },
  { id: 's2', courseName: '英语口语', teacherName: '李老师', dayOfWeek: 1, timeSlot: '10:00-11:40', classroom: 'B203' },
  { id: 's3', courseName: 'Python编程', teacherName: '王老师', dayOfWeek: 2, timeSlot: '08:00-09:40', classroom: '机房C' },
  { id: 's4', courseName: '高等数学', teacherName: '张老师', dayOfWeek: 2, timeSlot: '14:00-15:40', classroom: 'A101' },
  { id: 's5', courseName: '物理实验', teacherName: '刘老师', dayOfWeek: 3, timeSlot: '08:00-09:40', classroom: '实验室D' },
  { id: 's6', courseName: '英语口语', teacherName: '李老师', dayOfWeek: 3, timeSlot: '10:00-11:40', classroom: 'B203' },
  { id: 's7', courseName: 'Python编程', teacherName: '王老师', dayOfWeek: 4, timeSlot: '08:00-09:40', classroom: '机房C' },
  { id: 's8', courseName: '体育', teacherName: '陈老师', dayOfWeek: 5, timeSlot: '10:00-11:40', classroom: '操场' },
];

const initialClasses: ClassInfo[] = [
  {
    id: 'class1',
    className: '高一(3)班',
    classCode: '888888',
    teacherId: 'teacher1',
    teacherName: '张老师',
    courses: ['1', '2', '3', '4', '5'],
    createdAt: '2026-06-01T08:00:00'
  }
];

const initialPosts: Post[] = [
  { id: 'p1', author: '张老师', authorRole: 'teacher', content: '同学们好！明天下午3点有高等数学答疑直播，欢迎参加。', likes: 12, likedBy: ['student1'], createdAt: '2026-06-15T10:00:00', comments: 5 },
  { id: 'p2', author: '李老师', authorRole: 'teacher', content: '英语口语作业已发布，请大家在周五前提交录音文件。', likes: 8, likedBy: [], createdAt: '2026-06-14T14:30:00', comments: 3 },
  { id: 'p3', author: '求学同学', authorRole: 'student', content: '这次的数学考试好难啊，有没有大佬分享一下复习方法？', likes: 25, likedBy: ['student1', 'teacher1'], createdAt: '2026-06-13T08:20:00', comments: 8 },
  { id: 'p4', author: '求学同学', authorRole: 'student', content: 'Python课的小项目有人组队吗？求组队一起做！', likes: 6, likedBy: [], createdAt: '2026-06-12T19:45:00', comments: 2 },
];

export const useStudyStore = create<StudyState>()(
  persist(
    (set, get) => ({
      userRole: 'student',
      isCertified: false,
      certifiedRole: null,
      courses: initialCourses,
      homeworks: initialHomeworks,
      notifications: [],
      wrongNotes: initialWrongNotes,
      schedule: initialSchedule,
      allClasses: initialClasses,
      joinRequests: [],
      currentClassId: null,
      isApprovedForClass: false,
      posts: initialPosts,

      recordCourse: (title, duration, videoUrl, classId) => {
        const { courses, allClasses } = get();
        const newCourse: Course = {
          id: Math.random().toString(36).substr(2, 9),
          title,
          teacher: '我',
          duration,
          isLocked: false,
          status: 'published',
          videoUrl,
          classId,
        };
        
        // 如果选择了班级，将课程ID添加到班级的课程列表中
        let updatedClasses = allClasses;
        if (classId) {
          updatedClasses = allClasses.map(c => 
            c.id === classId ? { ...c, courses: [...c.courses, newCourse.id] } : c
          );
        }
        
        set({ courses: [newCourse, ...courses], allClasses: updatedClasses });
        return { success: true, message: videoUrl ? '课程发布成功！' : '课程创建成功！' };
      },

      switchRole: (role) => set({ userRole: role }),
      
      certifyRole: (role) => set({ isCertified: !!role, certifiedRole: role }),

      submitHomework: (homeworkId, fileUrl) => {
        const { homeworks } = get();
        set({
          homeworks: homeworks.map(hw => 
            hw.id === homeworkId ? { ...hw, status: 'submitted' } : hw
          )
        });
      },

      gradeHomework: (homeworkId, status, comment) => {
        const { homeworks } = get();
        set({
          homeworks: homeworks.map(hw => 
            hw.id === homeworkId ? { ...hw, status, teacherComment: comment, hasRedDot: status === 'redo' } : hw
          )
        });
      },

      markNotificationRead: (id) => {
        const { notifications } = get();
        set({
          notifications: notifications.map(n => n.id === id ? { ...n, read: true } : n)
        });
      },

      createClass: (className, classCode) => {
        const { allClasses } = get();
        const newClass: ClassInfo = {
          id: Math.random().toString(36).substr(2, 9),
          className,
          classCode,
          teacherId: 'teacher1',
          teacherName: '求学老师',
          courses: ['1', '2', '3'],
          createdAt: new Date().toISOString()
        };
        set({ allClasses: [...allClasses, newClass] });
        return { success: true, message: '班级创建成功！' };
      },

      findClassByCode: (code) => {
        const { allClasses } = get();
        return allClasses.find(c => c.classCode === code) || null;
      },

      applyToJoinClass: (classCode) => {
        const { allClasses, joinRequests, userRole } = get();
        const targetClass = allClasses.find(c => c.classCode === classCode);
        if (!targetClass) return { success: false, message: '未找到该班级' };
        
        const newRequest: JoinRequest = {
          id: Math.random().toString(36).substr(2, 9),
          classId: targetClass.id,
          classCode: targetClass.classCode,
          className: targetClass.className,
          studentName: userRole === 'student' ? '求学同学' : '求学老师',
          studentRole: userRole,
          status: 'pending',
          createdAt: new Date().toISOString(),
          teacherName: targetClass.teacherName
        };
        set({ joinRequests: [...joinRequests, newRequest] });
        return { success: true, message: '申请已发送，等待老师审核' };
      },

      approveJoinRequest: (requestId) => {
        const { joinRequests, allClasses, courses } = get();
        const request = joinRequests.find(r => r.id === requestId);
        if (request) {
          const targetClass = allClasses.find(c => c.id === request.classId);
          // 将该班级的课程添加到学生可见列表
          if (targetClass) {
            const classCourses = courses.filter(c => targetClass.courses.includes(c.id));
            set({
              joinRequests: joinRequests.map(r => r.id === requestId ? { ...r, status: 'approved' } : r),
              currentClassId: request.classId,
              isApprovedForClass: true
            });
          } else {
            set({
              joinRequests: joinRequests.map(r => r.id === requestId ? { ...r, status: 'approved' } : r),
              currentClassId: request.classId,
              isApprovedForClass: true
            });
          }
        }
      },

      rejectJoinRequest: (requestId) => {
        const { joinRequests } = get();
        set({
          joinRequests: joinRequests.map(r => r.id === requestId ? { ...r, status: 'rejected' } : r)
        });
      },

      getPendingRequests: () => {
        const { joinRequests } = get();
        return joinRequests.filter(r => r.status === 'pending');
      },

      getCurrentClassCourses: () => {
        const { courses, joinRequests, allClasses } = get();
        // 获取学生已审批通过的所有班级ID
        const approvedClassIds = joinRequests
          .filter(r => r.status === 'approved')
          .map(r => r.classId);
        
        // 获取所有已加入的班级信息
        const joinedClasses = allClasses.filter(c => approvedClassIds.includes(c.id));
        
        // 获取所有已加入班级的课程ID
        const classCourseIds = joinedClasses.flatMap(c => c.courses);
        
        // 根据课程ID过滤课程，或者课程没有班级限制（classId为空）
        return courses.filter(c => 
          classCourseIds.includes(c.id) || !c.classId
        );
      },

      getTeacherCourses: () => {
        const { courses } = get();
        return courses.filter(c => c.teacher === '张老师' || c.teacher === '李老师' || c.teacher === '王老师');
      },

      addPost: (content) => {
        const { userRole, posts } = get();
        const newPost: Post = {
          id: Math.random().toString(36).substr(2, 9),
          author: userRole === 'teacher' ? '求学老师' : '求学同学',
          authorRole: userRole,
          content,
          likes: 0,
          likedBy: [],
          createdAt: new Date().toISOString(),
          comments: 0,
        };
        set({ posts: [newPost, ...posts] });
      },

      toggleLike: (postId) => {
        const { posts, userRole } = get();
        const userId = userRole === 'teacher' ? 'teacher1' : 'student1';
        set({
          posts: posts.map(p => {
            if (p.id !== postId) return p;
            const hasLiked = p.likedBy.includes(userId);
            return {
              ...p,
              likes: hasLiked ? p.likes - 1 : p.likes + 1,
              likedBy: hasLiked ? p.likedBy.filter(id => id !== userId) : [...p.likedBy, userId]
            };
          })
        });
      }
    }),
    {
      name: 'study-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);