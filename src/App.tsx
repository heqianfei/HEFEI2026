import React from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { Toaster } from 'sonner';
import { TopBar } from './components/TopBar';
import { TabBar } from './components/TabBar';
import { StudentPage } from './pages/StudentPage';
import { TeacherPage } from './pages/TeacherPage';
import { CommunityPage } from './pages/CommunityPage';
import ProfilePage from './pages/ProfilePage';
import RoleSelectPage from './pages/RoleSelectPage';
import CertificationPage from './pages/CertificationPage';
import WrongNotesPage from './pages/WrongNotesPage';
import SchedulePage from './pages/SchedulePage';
import JoinClassPage from './pages/JoinClassPage';
import ClassManagementPage from './pages/ClassManagementPage';
import CreateClassPage from './pages/CreateClassPage';
import CourseDetailPage from './pages/CourseDetailPage';
import { useStudyStore } from './store/useStudyStore';

const MainLayout: React.FC = () => {
  return (
    <div className="flex flex-col h-screen bg-[#F5F7FA] overflow-hidden max-w-md mx-auto shadow-2xl relative">
      {/* Status Bar Mock (iOS style) */}
      <div className="h-10 bg-white flex items-center justify-between px-8 shrink-0">
        <span className="text-xs font-bold">9:41</span>
        <div className="flex gap-1.5 items-center">
          <div className="w-4 h-2.5 border border-slate-400 rounded-sm" />
          <div className="w-3.5 h-3.5 bg-slate-400 rounded-full" />
        </div>
      </div>

      <TopBar />
      
      <main className="flex-1 overflow-y-auto px-4 no-scrollbar">
        <Outlet />
      </main>

      <TabBar />
    </div>
  );
};

const App: React.FC = () => {
  const { isCertified, certifiedRole } = useStudyStore();

  return (
    <>
      <Routes>
        {/* 如果已认证，首页跳转到主界面 */}
        <Route path="/" element={isCertified ? <Navigate to="/main" /> : <RoleSelectPage />} />
        
        {/* 如果已认证，认证页也跳转到主界面 */}
        <Route path="/login" element={isCertified ? <Navigate to="/main" /> : <CertificationPage />} />
        
        {/* 主界面路由：包含顶部栏、TabBar和内容区 */}
        <Route path="/main" element={isCertified ? <MainLayout /> : <Navigate to="/" />}>
          <Route index element={<Navigate to={certifiedRole === 'teacher' ? 'teach' : 'learn'} />} />
          <Route path="learn" element={<StudentPage />} />
          <Route path="teach" element={<TeacherPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="wrong-notes" element={<WrongNotesPage />} />
          <Route path="schedule" element={<SchedulePage />} />
          <Route path="join-class" element={<JoinClassPage />} />
          <Route path="class-manage" element={<ClassManagementPage />} />
          <Route path="create-class" element={<CreateClassPage />} />
          <Route path="course/:courseId" element={<CourseDetailPage />} />
        </Route>
      </Routes>
      
      <Toaster position="top-center" richColors />
    </>
  );
};

export default App;
