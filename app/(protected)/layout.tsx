import { auth, signOut } from '@/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  GraduationCap,
  Settings,
  User,
  LogOut,
  Library,
  MessageSquare,
  FileText,
  Award,
  Briefcase,
  HelpCircle,
  Bell,
} from 'lucide-react';

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: BookOpen, label: 'My Courses', href: '/courses' },
    { icon: Calendar, label: 'Schedule', href: '/schedule' },
    { icon: GraduationCap, label: 'Grades', href: '/grades' },
    { icon: Library, label: 'Library', href: '/library' },
    { icon: FileText, label: 'Assignments', href: '/assignments' },
    { icon: MessageSquare, label: 'Messages', href: '/messages' },
    { icon: Award, label: 'Certificates', href: '/certificates' },
    { icon: Briefcase, label: 'Career Center', href: '/career' },
    { icon: HelpCircle, label: 'Support', href: '/support' },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="hidden w-full border-r bg-muted/40 md:flex md:w-64 md:shrink-0 md:flex-col">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Image
              src="/across-logo.svg"
              alt="Across Logo"
              width={150}
              height={40}
              className="h-10 w-auto"
            />
          </Link>
        </div>
        <div className="flex-1 overflow-auto py-2">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {sidebarItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            {/* Search or breadcrumbs could go here */}
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>

            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium">
                {session.user.name?.[0] || 'U'}
              </div>
              <span className="text-sm font-medium hidden md:block">
                {session.user.name}
              </span>
            </div>

            <form
              action={async () => {
                'use server';
                await signOut();
              }}
            >
              <Button variant="ghost" size="icon" title="Log out">
                <LogOut className="h-5 w-5" />
                <span className="sr-only">Log out</span>
              </Button>
            </form>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
