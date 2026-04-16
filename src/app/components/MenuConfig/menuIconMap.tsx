import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  ChartColumn,
  ClipboardList,
  FileBarChart,
  FileText,
  Folder,
  FolderOpen,
  Folders,
  GraduationCap,
  Layout,
  Menu,
  Monitor,
  PanelsTopLeft,
  PieChart,
  Shield,
  Smartphone,
  User,
  UserPlus,
  Users
} from 'lucide-react';

export const menuIconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  ChartColumn,
  ClipboardList,
  FileBarChart,
  FileText,
  Folder,
  FolderOpen,
  Folders,
  GraduationCap,
  Layout,
  Menu,
  Monitor,
  PanelsTopLeft,
  PieChart,
  Shield,
  Smartphone,
  User,
  UserPlus,
  Users
};

export const menuIconOptions = [
  'GraduationCap',
  'BookOpen',
  'FileText',
  'ClipboardList',
  'Calendar',
  'BarChart3',
  'PieChart',
  'UserPlus',
  'Users',
  'User',
  'PanelsTopLeft',
  'Folder',
  'Folders',
  'BadgeCheck'
];

export function getMenuIcon(iconName?: string | null) {
  return (iconName && menuIconMap[iconName]) || Folder;
}
