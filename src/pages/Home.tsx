import React from 'react';
import { motion } from 'framer-motion';
import {
  AppWindow,
  ArrowRight,
  BellRing,
  BookOpen,
  Building2,
  CalendarClock,
  Check,
  CircleHelp,
  CreditCard,
  FileSpreadsheet,
  Fingerprint,
  GraduationCap,
  IdCard,
  LineChart,
  Medal,
  MessageSquareMore,
  MonitorSmartphone,
  NotebookTabs,
  PlayCircle,
  ReceiptText,
  School,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TimerReset,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { GlassCard } from '@/components/shared/GlassCard';
import mobileDarkImage from '@/assets/mobile-dark.png';
import mobileLightImage from '@/assets/mobile-light.png';

const stats = [
  {
    value: 'One platform',
    label: 'for core school operations',
    detail: 'Admissions, student records, attendance, examinations, fees, communication, and reporting stay connected.',
  },
  {
    value: 'Role-based',
    label: 'access for every user',
    detail: 'Admins, teachers, students, and parents get the actions and information relevant to their responsibilities.',
  },
  {
    value: 'Real-time',
    label: 'academic and fee visibility',
    detail: 'Track attendance, results, dues, and notices without relying on disconnected spreadsheets.',
  },
  {
    value: 'Actionable',
    label: 'reports and dashboards',
    detail: 'Monitor school operations with structured summaries and detailed reports built for day-to-day decisions.',
  },
];

const trustBadges = ['Admission workflows', 'Attendance tracking', 'Exam & result records', 'Fee management tools'];

const modules = [
  {
    icon: Users,
    title: 'Admission Management',
    description: 'Organize enquiries, applications, approvals, and enrolment steps with a clear admission workflow.',
  },
  {
    icon: IdCard,
    title: 'Student Management',
    description: 'Maintain student profiles, academic details, contact records, and school information in one place.',
  },
  {
    icon: UserCheck,
    title: 'Attendance Tracking',
    description: 'Record daily attendance accurately and keep class-wise attendance visibility available to school teams.',
  },
  {
    icon: NotebookTabs,
    title: 'Examination & Results',
    description: 'Manage exam setup, marks entry, result preparation, and report cards through a structured process.',
  },
  {
    icon: CreditCard,
    title: 'Fee Management',
    description: 'Track fee structures, dues, receipts, reminders, and payment records within one finance workflow.',
  },
  {
    icon: CalendarClock,
    title: 'Timetable Management',
    description: 'Organize class schedules, subject periods, and daily academic routines in a school-ready format.',
  },
  {
    icon: BookOpen,
    title: 'Homework Assignments',
    description: 'Share homework, class instructions, and follow-up academic tasks in a simple, consistent workflow.',
  },
  {
    icon: MessageSquareMore,
    title: 'Communication Portal',
    description: 'Send announcements, circulars, reminders, and academic updates to parents, students, and staff.',
  },
  {
    icon: AppWindow,
    title: 'Role-Based Dashboards',
    description: 'Provide dedicated dashboards for administrators, teachers, students, and parents with the right context.',
  },
  {
    icon: FileSpreadsheet,
    title: 'Reports & Analytics',
    description: 'Generate operational reports for admissions, attendance, examinations, fees, and overall school activity.',
  },
  {
    icon: ReceiptText,
    title: 'Receipts & Records',
    description: 'Keep fee receipts and important school records organized and easy to retrieve when needed.',
  },
  {
    icon: ShieldCheck,
    title: 'Access & Permissions',
    description: 'Support secure, role-based access so each stakeholder works within the appropriate data scope.',
  },
];

const whyChoose = [
  {
    icon: Sparkles,
    title: 'Built for school workflows',
    description: 'EDUVIX is designed around the daily academic and administrative processes schools actually manage.',
  },
  {
    icon: TimerReset,
    title: 'Straightforward onboarding',
    description: 'School teams can move into a more organized system with guided setup and structured implementation.',
  },
  {
    icon: Fingerprint,
    title: 'Secure role-based access',
    description: 'Different user roles can work inside the same system with visibility aligned to their responsibilities.',
  },
  {
    icon: LineChart,
    title: 'Management-ready reporting',
    description: 'Leadership teams can review admissions, attendance, examinations, and fees through clear reporting views.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Accessible across devices',
    description: 'Key workflows remain usable across desktop, tablet, and mobile screens for school teams and parents.',
  },
  {
    icon: ShieldCheck,
    title: 'Focused product scope',
    description: 'The platform is presented around the modules EDUVIX supports today, without overstating capabilities.',
  },
];

const connectedWorkflows = [
  {
    icon: Users,
    name: 'Admissions to student records',
    detail: 'Approved admissions move naturally into the student management workflow without duplicate data entry.',
  },
  {
    icon: UserCheck,
    name: 'Attendance to communication',
    detail: 'Attendance visibility can support timely updates for administrators, teachers, and parent communication.',
  },
  {
    icon: NotebookTabs,
    name: 'Exams to report cards',
    detail: 'Assessment records stay aligned with result processing and report card preparation.',
  },
  {
    icon: Wallet,
    name: 'Fees to receipts',
    detail: 'Fee records, due tracking, reminders, and receipts remain connected inside one finance flow.',
  },
  {
    icon: CalendarClock,
    name: 'Timetable to homework',
    detail: 'Class scheduling and assignment planning can be managed in a coordinated academic workflow.',
  },
  {
    icon: FileSpreadsheet,
    name: 'Dashboards to reports',
    detail: 'Operational data can be reviewed through summary dashboards and more detailed reporting views.',
  },
];

const mobileFeatures = [
  {
    icon: BellRing,
    title: 'Real-time notifications',
    description: 'Receive important updates, circulars, and school alerts without waiting for manual follow-up.',
  },
  {
    icon: UserCheck,
    title: 'Attendance and results on mobile',
    description: 'Check attendance visibility and examination updates from a mobile-friendly interface.',
  },
  {
    icon: MessageSquareMore,
    title: 'Parent-teacher communication',
    description: 'Keep communication flowing between school teams and families through a connected portal.',
  },
  {
    icon: BookOpen,
    title: 'Homework and announcements',
    description: 'Access homework details, notices, and school announcements from anywhere.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure role-based login',
    description: 'Administrators, teachers, students, and parents access the right information based on their roles.',
  },
];

const platformHighlights = [
  {
    title: 'Student lifecycle in one system',
    description:
      'From admission to attendance, examinations, fee records, and communication, EDUVIX keeps core school data organized in one place.',
  },
  {
    title: 'Clear academic coordination',
    description:
      'Timetables, homework, notices, and results stay aligned so administrators and teachers can work with more consistency.',
  },
  {
    title: 'Better visibility for school teams',
    description:
      'Role-based dashboards and reports help school leadership review operations without relying on scattered files or manual follow-up.',
  },
];

const faqs = [
  {
    question: 'What type of product is EDUVIX?',
    answer:
      'EDUVIX is a school ERP and school management system designed to organize admissions, student records, attendance, examinations, fee management, communication, and reporting.',
  },
  {
    question: 'Which core modules are available in EDUVIX?',
    answer:
      'EDUVIX covers admission management, student management, attendance tracking, examination and results, fee management, timetable management, homework assignments, communication tools, dashboards, and reports.',
  },
  {
    question: 'Does EDUVIX include transport management?',
    answer:
      'No. Transport management is not part of the current EDUVIX product and is not represented as a module on this website.',
  },
  {
    question: 'Can schools manage fees and academic records in the same system?',
    answer:
      'Yes. EDUVIX keeps fee records, receipts, attendance, examinations, report cards, and student information within the same platform.',
  },
  {
    question: 'Who uses EDUVIX inside a school?',
    answer:
      'EDUVIX is intended for administrators, teachers, students, and parents, with role-based dashboards and access aligned to each user type.',
  },
];

const screenshotCards = [
  {
    title: 'Unified Admin Dashboard',
    description: 'Track attendance summaries, fee activity, notices, and school-wide updates from one dashboard view.',
    metric: 'Admin overview',
    image:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Academic Operations View',
    description: 'Coordinate timetables, examinations, homework updates, and academic planning with less manual follow-up.',
    metric: 'Academic workflow',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Parent Experience Panel',
    description: 'Give parents clear access to notices, attendance updates, homework, and fee-related information.',
    metric: 'Parent access',
    image:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
  },
];

const workflowPillars = ['Admissions', 'Student Records', 'Attendance', 'Examinations', 'Fees', 'Reporting'];

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) => (
  <div className="mx-auto max-w-3xl text-center">
    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-electric-blue">{eyebrow}</p>
    <h2 className="text-3xl font-display font-bold sm:text-4xl md:text-5xl">{title}</h2>
    <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
  </div>
);

const Home: React.FC = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <section id="home" className="relative overflow-hidden pt-24 sm:pt-28">
        <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 via-transparent to-electric-violet/10" />
        <div className="absolute inset-0 opacity-70">
          <div className="absolute left-[10%] top-24 h-72 w-72 rounded-full bg-electric-blue/20 blur-3xl animate-float" />
          <div
            className="absolute right-[6%] top-1/3 h-80 w-80 rounded-full bg-electric-violet/20 blur-3xl animate-float"
            style={{ animationDelay: '1.8s' }}
          />
          <div
            className="absolute bottom-10 left-1/3 h-60 w-60 rounded-full bg-electric-blue/10 blur-3xl animate-float"
            style={{ animationDelay: '3.4s' }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="max-w-3xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-foreground/80 backdrop-blur-xl">
                <Sparkles className="h-4 w-4 text-electric-blue" />
                Built for schools that need structure, clarity, and reliable workflows
              </div>

              <h1 className="text-4xl font-display font-bold tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.85rem] xl:leading-[1.02]">
                <span className="gradient-text">School ERP that feels premium</span>
                <br />
                <span className="text-foreground">for admins, teachers, and parents.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
                EDUVIX brings admissions, student records, attendance, examinations, fee management, communication, and reporting together in one structured school management platform.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href="#contact">
                  <Button size="lg" className="group w-full cursor-pointer sm:w-auto">
                    Book a Live Demo
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Button>
                </a>
                <a href="#screenshots">
                  <Button size="lg" variant="outline" className="group w-full cursor-pointer sm:w-auto">
                    <PlayCircle className="mr-2 h-5 w-5 text-electric-blue transition-transform group-hover:scale-110" />
                    See Product Preview
                  </Button>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {trustBadges.map((badge) => (
                  <div
                    key={badge}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-muted-foreground backdrop-blur-xl"
                  >
                    <Check className="h-4 w-4 text-electric-blue" />
                    {badge}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="relative"
            >
              <div className="absolute -left-8 top-10 hidden h-24 w-24 rounded-3xl border border-white/10 bg-white/10 backdrop-blur-xl lg:block" />
              <GlassCard className="relative overflow-hidden rounded-[2rem] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/60">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div>
                      <p className="text-sm font-semibold text-white/90">EDUVIX Executive View</p>
                      <p className="text-xs text-white/50">A unified overview of academic, fee, and communication workflows</p>
                    </div>
                    <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                      School-ready workflow
                    </div>
                  </div>

                  <div className="relative aspect-[4/4.4] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80"
                      alt="Students and administrators in a modern school environment"
                      className="h-full w-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-950/70 via-slate-950/35 to-electric-blue/25" />

                    <div className="absolute inset-0 p-5 sm:p-6">
                      <div className="grid gap-4">
                        <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
                          <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-xl">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-xs uppercase tracking-[0.2em] text-white/45">Fee overview</p>
                                <p className="mt-2 text-2xl font-bold text-white">Due records and receipts</p>
                              </div>
                              <div className="rounded-2xl bg-electric-blue/15 p-3 text-electric-blue">
                                <Wallet className="h-6 w-6" />
                              </div>
                            </div>
                            <div className="mt-4 h-2 rounded-full bg-white/10">
                              <div className="h-2 w-[78%] rounded-full bg-gradient-to-r from-electric-blue to-electric-violet" />
                            </div>
                            <p className="mt-3 text-sm text-white/65">Review dues, receipts, and fee follow-ups from one organized finance view.</p>
                          </div>

                          <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-xl">
                            <p className="text-xs uppercase tracking-[0.2em] text-white/45">Today</p>
                            <div className="mt-3 space-y-3 text-sm text-white/75">
                              <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                                <span>Attendance marked</span>
                                <span className="text-electric-blue">Updated</span>
                              </div>
                              <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                                <span>Results in progress</span>
                                <span>Prepared</span>
                              </div>
                              <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
                                <span>Parent notices</span>
                                <span>Scheduled</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-slate-950/55 p-4 backdrop-blur-xl">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs uppercase tracking-[0.2em] text-white/45">Operational command center</p>
                              <p className="mt-1 text-lg font-semibold text-white">Everything the school needs, visible at a glance</p>
                            </div>
                            <div className="hidden rounded-full border border-white/10 px-3 py-1 text-xs text-white/60 sm:block">
                              Role-based access
                            </div>
                          </div>
                          <div className="mt-4 grid gap-3 sm:grid-cols-3">
                            {[
                              ['Admissions', 'Applications reviewed'],
                              ['Exams', 'Report cards prepared'],
                              ['Reports', 'Attendance and fee summaries'],
                            ].map(([label, value]) => (
                              <div key={label} className="rounded-2xl bg-white/5 p-3">
                                <p className="text-sm text-white/50">{label}</p>
                                <p className="mt-1 text-sm font-medium text-white/85">{value}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      <AnimatedSection>
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:grid-cols-[1.2fr_0.8fr] md:items-center md:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-electric-blue">Core school workflows</p>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
                EDUVIX is designed around the operational areas schools manage every day, with one connected system instead of scattered tools.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              {workflowPillars.map((logo) => (
                <div
                  key={logo}
                  className="flex min-h-[58px] min-w-[108px] items-center justify-center rounded-2xl border border-white/10 bg-black/10 px-4 py-4 text-center text-sm font-medium leading-5 text-foreground/75"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="stats" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Platform overview"
            title={
              <>
                Core capabilities schools expect from a <span className="gradient-text">modern ERP</span>
              </>
            }
            description="EDUVIX is built to help schools manage essential academic and administrative workflows with more clarity, consistency, and control."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.06}>
                <GlassCard className="h-full rounded-[1.75rem] p-7">
                  <p className="text-4xl font-display font-bold gradient-text">{stat.value}</p>
                  <h3 className="mt-4 text-xl font-semibold">{stat.label}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{stat.detail}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="modules" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Product modules"
            title={
              <>
                A complete ERP stack for the <span className="gradient-text">entire institution</span>
              </>
            }
            description="These are the current EDUVIX modules for school operations, academic coordination, communication, and reporting."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {modules.map((module, index) => (
              <AnimatedSection key={module.title} delay={index * 0.03}>
                <GlassCard className="group h-full rounded-[1.5rem] p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-blue/20 to-electric-violet/20 text-electric-blue transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <module.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold">{module.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{module.description}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="why-eduvix" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-electric-blue">Why choose EDUVIX</p>
              <h2 className="mt-4 text-3xl font-display font-bold sm:text-4xl md:text-5xl">
                A more structured platform for <span className="gradient-text">daily school operations</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                EDUVIX is designed to reduce administrative friction by bringing admissions, academics, fees, communication, and reporting into one dependable operating system for schools.
              </p>

              <GlassCard className="mt-8 rounded-[1.75rem] p-7">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl bg-gradient-to-br from-electric-blue/20 to-electric-violet/20 p-3 text-electric-blue">
                    <Target className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">From fragmented admin to one connected workflow</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      EDUVIX helps school teams manage admissions, attendance, examinations, fees, communication, and reporting in one connected system.
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {whyChoose.map((item, index) => (
                <AnimatedSection key={item.title} delay={index * 0.05}>
                  <GlassCard className="h-full rounded-[1.5rem] p-6">
                    <item.icon className="h-10 w-10 text-electric-blue" />
                    <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                  </GlassCard>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="screenshots" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Product screenshots"
            title={
              <>
                Clear product storytelling through <span className="gradient-text">visual previews</span>
              </>
            }
            description="Preview how EDUVIX organizes school operations through dashboard views built for administrators, academic teams, and parent-facing communication."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {screenshotCards.map((card, index) => (
              <AnimatedSection key={card.title} delay={index * 0.08}>
                <GlassCard className="group h-full overflow-hidden rounded-[1.75rem] p-0">
                  <div className="relative aspect-[4/4.6] overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                    <div className="absolute inset-x-4 top-4 rounded-2xl border border-white/10 bg-slate-950/60 p-4 backdrop-blur-xl">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white/90">{card.title}</p>
                        <span className="rounded-full bg-electric-blue/15 px-3 py-1 text-xs font-medium text-electric-blue">
                          {card.metric}
                        </span>
                      </div>
                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl bg-white/5 p-3 text-left">
                          <p className="text-xs uppercase tracking-[0.18em] text-white/45">Primary panel</p>
                          <p className="mt-2 text-sm text-white/75">Designed for fast scanning and clearer school operations.</p>
                        </div>
                        <div className="rounded-xl bg-white/5 p-3 text-left">
                          <p className="text-xs uppercase tracking-[0.18em] text-white/45">Connected workflow</p>
                          <p className="mt-2 text-sm text-white/75">Admissions, academics, fees, and reporting remain easier to follow.</p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="text-xl font-semibold text-white">{card.title}</p>
                      <p className="mt-3 text-sm leading-6 text-white/70">{card.description}</p>
                    </div>
                  </div>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="mobile-app" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <GlassCard className="relative overflow-hidden rounded-[2rem] p-0">
              <div className="relative min-h-[620px] overflow-hidden bg-gradient-to-br from-electric-blue/10 via-transparent to-electric-violet/10 p-8 sm:p-10">
                <div className="absolute left-8 top-8 h-40 w-40 rounded-full bg-electric-blue/15 blur-3xl" />
                <div className="absolute bottom-8 right-8 h-48 w-48 rounded-full bg-electric-violet/15 blur-3xl" />
                <div className="relative flex h-full items-center justify-center">
                  <div className="relative w-full max-w-[360px]">
                    <div className="absolute inset-x-10 top-10 h-[84%] rounded-[3rem] bg-gradient-to-b from-electric-blue/20 to-electric-violet/20 blur-3xl" />
                    <img
                      src={mobileLightImage}
                      alt="EDUVIX mobile app light mode"
                      className="relative mx-auto block w-full rounded-[20px] drop-shadow-[0_24px_60px_rgba(0,0,0,0.28)] dark:hidden"
                    />
                    <img
                      src={mobileDarkImage}
                      alt="EDUVIX mobile app dark mode"
                      className="relative mx-auto hidden w-full rounded-[20px] drop-shadow-[0_24px_60px_rgba(0,0,0,0.38)] dark:block"
                    />
                    <div className="absolute -left-3 top-12 hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-xs text-foreground/75 backdrop-blur-xl sm:block">
                      Live updates
                    </div>
                    <div className="absolute -right-3 bottom-14 hidden rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-xs text-foreground/75 backdrop-blur-xl sm:block">
                      Secure role access
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-electric-blue">Mobile app</p>
              <h2 className="mt-4 text-3xl font-display font-bold sm:text-4xl md:text-5xl">
                EDUVIX stays in reach for <span className="gradient-text">administrators, teachers, students, and parents</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                The EDUVIX mobile experience keeps school operations, academic updates, and communication accessible beyond the desktop so every stakeholder can stay informed and responsive.
              </p>

              <div className="mt-8 grid gap-4">
                {mobileFeatures.map((feature) => (
                  <div key={feature.title} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-4 backdrop-blur-xl">
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl bg-gradient-to-br from-electric-blue/20 to-electric-violet/20 p-3 text-electric-blue">
                        <feature.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold sm:text-lg">{feature.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <a href="#contact">
                  <Button size="lg" className="w-full cursor-pointer sm:w-auto">
                    Request Product Demo
                  </Button>
                </a>
                <a href="https://play.google.com/store/search?q=EDUVIX&c=apps" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="group w-full cursor-pointer sm:w-auto">
                    <PlayCircle className="mr-2 h-5 w-5 text-electric-blue transition-transform group-hover:scale-110" />
                    View on Play Store
                  </Button>
                </a>
                <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl sm:max-w-[320px]">
                  <div className="rounded-xl bg-gradient-to-br from-electric-blue/20 to-electric-violet/20 p-2 text-electric-blue">
                    <School className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-electric-blue/80">
                      Mobile access
                    </p>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">
                      For admins, teachers, students, and parents
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="integrations" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Connected workflows"
            title={
              <>
                EDUVIX keeps school processes <span className="gradient-text">working together</span>
              </>
            }
            description="Core school workflows are connected so teams can move from admissions to academics, fees, communication, and reporting without switching between disconnected records."
          />
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {connectedWorkflows.map((integration, index) => (
              <AnimatedSection key={integration.name} delay={index * 0.05}>
                <GlassCard className="h-full rounded-[1.5rem] p-6">
                  <integration.icon className="h-10 w-10 text-electric-blue" />
                  <h3 className="mt-4 text-xl font-semibold">{integration.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{integration.detail}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="testimonials" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Platform highlights"
            title={
              <>
                Built around the operational needs of <span className="gradient-text">real schools</span>
              </>
            }
            description="EDUVIX focuses on the workflows schools use every day, with a structure that keeps operations, academics, and communication in sync."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {platformHighlights.map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 0.08}>
                <GlassCard className="h-full rounded-[1.75rem] p-7">
                  <div className="flex gap-1 text-electric-blue">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 text-base leading-7 text-foreground/90">{item.description}</p>
                  <div className="mt-8 border-t border-white/10 pt-5">
                    <p className="text-sm font-medium text-muted-foreground">EDUVIX platform capability</p>
                  </div>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="faq" className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <SectionHeading
            eyebrow="FAQ"
            title={
              <>
                Common questions from school teams evaluating a <span className="gradient-text">School ERP</span>
              </>
            }
            description="These answers summarize the current EDUVIX scope so schools can evaluate the platform with accurate expectations."
          />

          <div className="mt-14 space-y-4">
            {faqs.map((item, index) => (
              <AnimatedSection key={item.question} delay={index * 0.04}>
                <GlassCard hover={false} className="rounded-[1.5rem] p-0">
                  <div className="flex items-start gap-4 p-6 sm:p-7">
                    <div className="mt-1 rounded-2xl bg-electric-blue/15 p-3 text-electric-blue">
                      <CircleHelp className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{item.question}</h3>
                      <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.answer}</p>
                    </div>
                  </div>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <GlassCard className="relative overflow-hidden rounded-[2.25rem] p-0">
            <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/10 via-transparent to-electric-violet/10" />
            <div className="relative grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-14">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-electric-blue">Final call to action</p>
                <h2 className="mt-4 max-w-2xl text-3xl font-display font-bold sm:text-4xl md:text-5xl">
                  Replace disconnected school operations with one <span className="gradient-text">trusted platform</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                  If your team is juggling spreadsheets, manual follow-up, or separate systems for fees, attendance, examinations, and communication, EDUVIX can bring those workflows into one organized platform.
                </p>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a href="mailto:info@eduvixtech.com">
                    <Button size="lg" className="group w-full cursor-pointer sm:w-auto">
                      Schedule Your Demo
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </a>
                  <a href="#modules">
                    <Button size="lg" variant="outline" className="w-full cursor-pointer sm:w-auto">
                      Explore All Modules
                    </Button>
                  </a>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
                {[
                  {
                    icon: Medal,
                    title: 'Professional onboarding',
                    detail: 'Structured implementation, training, and support designed for school teams.',
                  },
                  {
                    icon: Building2,
                    title: 'Built for school operations',
                    detail: 'Focused on admissions, attendance, academics, fees, communication, and reporting.',
                  },
                  {
                    icon: GraduationCap,
                    title: 'Education-specific workflows',
                    detail: 'Purpose-built for the day-to-day processes schools need to manage consistently.',
                  },
                ].map((item) => (
                  <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-black/10 p-5 backdrop-blur-xl">
                    <div className="flex items-start gap-4">
                      <div className="rounded-2xl bg-gradient-to-br from-electric-blue/20 to-electric-violet/20 p-3 text-electric-blue">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </section>
      </AnimatedSection>
    </div>
  );
};

export default Home;
