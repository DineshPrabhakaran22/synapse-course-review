import { UserRole } from '@/app/generated/prisma/enums';
import { auth } from '@/auth';
import { Button } from '@/components/ui/button';
import {
  Bell,
  BookOpen,
  Calendar,
  Clock,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';

export default async function DashboardPage() {
  const session = await auth();

  const roleTitles: Partial<Record<UserRole, string>> = {
    [UserRole.STUDENT]: 'Student Dashboard',
    [UserRole.PHD_STUDENT]: 'PhD Student Dashboard',
    [UserRole.ACADEMIC_STAFF]: 'Academic Staff Dashboard',
    [UserRole.ADMINISTRATIVE_STAFF]: 'Administrative Staff Dashboard',
    [UserRole.STUDENT_ASSISTANT]: 'Student Assistant Dashboard',
  };

  const dashboardTitle =
    session?.user?.role && roleTitles[session.user.role]
      ? roleTitles[session.user.role]
      : 'Dashboard';

  // Dummy data for the dashboard
  const studentInfo = {
    name: session?.user?.name || 'Student',
    program: 'Computer Science',
    semester: '4th Semester',
    gpa: '3.8',
    credits: '86 / 120',
  };

  const stats = [
    {
      label: 'Current GPA',
      value: '3.8',
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      label: 'Credits Earned',
      value: '86',
      subValue: '/ 120',
      icon: GraduationCap,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      label: 'Active Courses',
      value: '5',
      icon: BookOpen,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
    {
      label: 'Upcoming Exams',
      value: '3',
      icon: Calendar,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      title: 'Database Systems Midterm',
      date: 'Dec 15, 2025',
      time: '10:00 AM',
      location: 'Room 304',
    },
    {
      id: 2,
      title: 'Software Engineering Project Due',
      date: 'Dec 18, 2025',
      time: '11:59 PM',
      location: 'Online Submission',
    },
    {
      id: 3,
      title: 'Algorithms Final Exam',
      date: 'Dec 22, 2025',
      time: '09:00 AM',
      location: 'Main Hall',
    },
  ];

  const recentCourses = [
    {
      id: 1,
      code: 'CS301',
      name: 'Database Systems',
      progress: 75,
      nextClass: 'Mon, 10:00 AM',
    },
    {
      id: 2,
      code: 'CS302',
      name: 'Software Engineering',
      progress: 60,
      nextClass: 'Tue, 02:00 PM',
    },
    {
      id: 3,
      code: 'CS303',
      name: 'Algorithms & Data Structures',
      progress: 85,
      nextClass: 'Wed, 11:00 AM',
    },
    {
      id: 4,
      code: 'MATH202',
      name: 'Linear Algebra',
      progress: 40,
      nextClass: 'Thu, 09:00 AM',
    },
  ];

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Section */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {dashboardTitle}
            </h1>
            <p className="text-muted-foreground">
              Welcome back, {studentInfo.name}. Here&apos;s what&apos;s
              happening today.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <Button>
              <Calendar className="mr-2 h-4 w-4" />
              View Schedule
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="rounded-xl border bg-card text-card-foreground shadow-sm p-6"
            >
              <div className="flex items-center justify-between space-y-0 pb-2">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </p>
                <div className={`p-2 rounded-full ${stat.bgColor}`}>
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <div className="text-2xl font-bold">{stat.value}</div>
                {stat.subValue && (
                  <span className="text-sm text-muted-foreground">
                    {stat.subValue}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Enrolled Courses */}
          <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow-sm">
            <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="font-semibold leading-none tracking-tight">
                Current Courses
              </h3>
              <Button variant="ghost" size="sm" className="text-sm">
                View All
              </Button>
            </div>
            <div className="p-6 pt-0">
              <div className="space-y-4">
                {recentCourses.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {course.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {course.code} • Next: {course.nextClass}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-24 bg-secondary rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-8 text-right">
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="col-span-3 rounded-xl border bg-card text-card-foreground shadow-sm">
            <div className="p-6 flex flex-row items-center justify-between space-y-0 pb-2">
              <h3 className="font-semibold leading-none tracking-tight">
                Upcoming Events
              </h3>
            </div>
            <div className="p-6 pt-0">
              <div className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div
                    key={event.id}
                    className="flex items-start gap-4 rounded-lg border p-3"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {event.title}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span>{event.date}</span>
                        <span>•</span>
                        <span>{event.time}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {event.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4" variant="outline">
                View Calendar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
