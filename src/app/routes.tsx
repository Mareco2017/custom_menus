import { createBrowserRouter } from 'react-router';
import { MainLayout } from './components/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { MenuConfig } from './pages/MenuConfig';
import { MenuSchemeList } from './pages/MenuSchemeList';
import { PermissionManage } from './pages/PermissionManage';
import { Courses } from './pages/Courses';
import { Exams } from './pages/Exams';
import { Reports } from './pages/Reports';
import { Students } from './pages/Students';
import { NotFound } from './pages/NotFound';
import Settings from './pages/Settings';
import CourseList from './pages/CourseList';
import ExerciseManagement from './pages/ExerciseManagement';
import ExerciseImport from './pages/ExerciseImport';
import ExamSignup from './pages/ExamSignup';
import QuestionBank from './pages/QuestionBank';
import MobilePortal from './pages/MobilePortal';
import PcPortal from './pages/PcPortal';
import CustomReport from './pages/CustomReport';
import GlobalConfig from './pages/GlobalConfig';
import MultiCompanyConfig from './pages/MultiCompanyConfig';
import MenuManagement from './pages/MenuManagement';
import NotificationSettings from './pages/NotificationSettings';
import { MenuPreviewPage } from './pages/MenuPreview';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: Dashboard },
      { path: 'courses', Component: Courses },
      { path: 'courses/list', Component: CourseList },
      { path: 'courses/create', Component: Courses },
      { path: 'courses/category', Component: Courses },
      { path: 'learning/practice/exercises', Component: ExerciseManagement },
      { path: 'learning/practice/import', Component: ExerciseImport },
      { path: 'learning/practice/bank', Component: QuestionBank },
      { path: 'learning/homework', Component: Courses },
      { path: 'learning/records', Component: Courses },
      { path: 'learning/stats/overview', Component: Reports },
      { path: 'learning/stats/progress', Component: Reports },
      { path: 'learning/stats/ranking', Component: Reports },
      { path: 'exams', Component: Exams },
      { path: 'exams/list', Component: Exams },
      { path: 'exams/create', Component: Exams },
      { path: 'exams/signup', Component: ExamSignup },
      { path: 'exams/grades', Component: Exams },
      { path: 'homework', Component: Courses },
      { path: 'training-plan', Component: Courses },
      { path: 'signup', Component: Courses },
      { path: 'reports', Component: Reports },
      { path: 'students', Component: Students },
      { path: 'menu-config', Component: MenuSchemeList },
      { path: 'menu-config/:id', Component: MenuConfig },
      { path: 'permissions', Component: PermissionManage },
      { path: 'settings', Component: Settings },
      { path: 'system/portal/mobile', Component: MobilePortal },
      { path: 'system/portal/pc', Component: PcPortal },
      { path: 'system/custom-report', Component: CustomReport },
      { path: 'platform/global-config', Component: GlobalConfig },
      { path: 'platform/multi-company-config', Component: MultiCompanyConfig },
      { path: 'platform/menu-management', Component: MenuManagement },
      { path: 'platform/notification-settings', Component: NotificationSettings },
      { path: 'menu-preview', Component: MenuPreviewPage },
      { path: '*', Component: NotFound }
    ]
  }
]);
