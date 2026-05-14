import {
  Accessibility,
  BookOpen,
  Gauge,
  GraduationCap,
  Headphones,
  LibraryBig,
  PackageCheck,
  PlaySquare,
  Receipt,
  ShieldCheck,
  Sparkles,
  UserRound,
  UsersRound,
} from "lucide-react";

export const mainNav = [
  { title: "Library", href: "/library", icon: LibraryBig },
  { title: "Audio", href: "/audiobooks", icon: Headphones },
  { title: "Videos", href: "/videos", icon: PlaySquare },
  { title: "Quizzes", href: "/quizzes", icon: GraduationCap },
  { title: "Accessibility", href: "/accessibility", icon: Accessibility },
  { title: "Pricing", href: "/pricing", icon: PackageCheck },
] as const;

export const dashboardNav = [
  { title: "Learning", href: "/dashboard", icon: Gauge },
  { title: "Downloads", href: "/downloads", icon: BookOpen },
  { title: "Profile", href: "/profile", icon: UserRound },
] as const;

export const adminNav = [
  { title: "Overview", href: "/admin", icon: ShieldCheck },
  { title: "Books", href: "/admin/books", icon: LibraryBig },
  { title: "Users", href: "/admin/users", icon: UsersRound },
  { title: "Orders", href: "/admin/orders", icon: Receipt },
] as const;

export const learnerSegments = [
  { title: "Children", href: "/library?audience=children", icon: Sparkles },
  { title: "Students", href: "/library?audience=students", icon: GraduationCap },
  { title: "Adults", href: "/library?audience=adults", icon: BookOpen },
  {
    title: "Special Needs",
    href: "/accessibility",
    icon: Accessibility,
  },
] as const;
