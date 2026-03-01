import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  GraduationCap,
  CalendarCheck2,
  ClipboardList,
  Wallet,
  MessagesSquare,
  LayoutDashboard,
  ShieldCheck,
  Layers,
  Mail,
  MapPin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { GlassCard } from '@/components/shared/GlassCard';

const features = [
  {
    icon: GraduationCap,
    title: 'Student Management',
    description: 'Manage admissions, student profiles, academic records, and progression in one platform.',
  },
  {
    icon: CalendarCheck2,
    title: 'Attendance Tracking',
    description: 'Track attendance in real time with automated notifications and actionable reports.',
  },
  {
    icon: ClipboardList,
    title: 'Exam & Result Management',
    description: 'Create exam schedules, publish results, and analyze outcomes with role-based controls.',
  },
  {
    icon: Wallet,
    title: 'Fee Management',
    description: 'Automate invoicing, fee collection, due reminders, and finance reconciliation workflows.',
  },
  {
    icon: MessagesSquare,
    title: 'Parent-Teacher Communication',
    description: 'Enable seamless communication through announcements, messages, and progress updates.',
  },
  {
    icon: LayoutDashboard,
    title: 'Role-Based Dashboard',
    description: 'Deliver dedicated dashboards for admins, teachers, students, and parents with secure access.',
  },
];

const pricingTiers = [
  {
    name: 'Basic',
    price: '$49',
    description: 'Best for small schools getting started with digital operations.',
    cta: 'Get Basic',
    highlighted: false,
    features: ['Up to 300 students', 'Core student records', 'Attendance module', 'Email support'],
  },
  {
    name: 'Pro',
    price: '$129',
    description: 'Ideal for growing schools that need full ERP workflows.',
    cta: 'Start Pro',
    highlighted: true,
    features: [
      'Up to 1500 students',
      'Exam & result automation',
      'Fee and accounting workflows',
      'Parent communication portal',
      'Priority support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For institutions and groups needing scale, control, and integrations.',
    cta: 'Talk to Sales',
    highlighted: false,
    features: [
      'Unlimited students',
      'Multi-campus architecture',
      'Advanced analytics',
      'SSO + custom integrations',
      'Dedicated success manager',
    ],
  },
];

const techStack = [
  { layer: 'Frontend', value: 'React, TypeScript, Vite' },
  { layer: 'Backend', value: '.NET Web API' },
  { layer: 'Database', value: 'PostgreSQL' },
  { layer: 'Deployment', value: 'Azure' },
  { layer: 'Containerization', value: 'Docker' },
];

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/10 via-transparent to-electric-violet/10" />
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-electric-blue/20 blur-3xl animate-float" />
          <div
            className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-electric-violet/20 blur-3xl animate-float"
            style={{ animationDelay: '2s' }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-electric-blue">
              EDUVIX - Smart SaaS School Management Platform
            </p>
            <h1 className="mb-6 text-5xl font-display font-bold sm:text-6xl md:text-7xl lg:text-8xl">
              <span className="gradient-text">Smart School Management</span>
              <br />
              <span className="text-foreground">Made Simple</span>
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-lg text-muted-foreground sm:text-xl md:text-2xl">
              A powerful cloud-based SaaS platform to manage students, teachers, attendance, exams, and fees.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <a href="#contact">
                <Button size="lg" className="group cursor-pointer">
                  Request Demo
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </a>
              <a href="#features">
                <Button size="lg" variant="outline" className="cursor-pointer">
                  Explore Features
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatedSection>
        <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-display font-bold sm:text-4xl md:text-5xl">
            Core <span className="gradient-text">Features</span>
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.08}>
                <GlassCard className="h-full">
                  <feature.icon className="mb-4 h-12 w-12 text-electric-blue" />
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <GlassCard className="px-8 py-10 md:px-12 md:py-14">
            <h2 className="mb-6 text-3xl font-display font-bold sm:text-4xl md:text-5xl">
              About <span className="gradient-text">EDUVIX</span>
            </h2>
            <p className="mb-4 text-lg text-muted-foreground">
              EDUVIX is a scalable, secure, and cloud-native school ERP SaaS platform built for modern educational
              institutions.
            </p>
            <p className="text-muted-foreground">
              From admissions to academics, attendance, examinations, fee operations, and parent engagement, EDUVIX
              centralizes institution-wide workflows into one intuitive digital ecosystem that grows with your campus.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-muted-foreground">Deployment</p>
                <p className="mt-1 font-semibold">Cloud Native</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-muted-foreground">Security</p>
                <p className="mt-1 font-semibold">Role-Based + Audit Ready</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <p className="text-sm text-muted-foreground">Scalability</p>
                <p className="mt-1 font-semibold">Single Campus to Multi-Campus</p>
              </div>
            </div>
          </GlassCard>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="pricing" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-center text-3xl font-display font-bold sm:text-4xl md:text-5xl">
            Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Flexible plans for schools at every growth stage. All plans include onboarding and training resources.
          </p>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {pricingTiers.map((tier, index) => (
              <AnimatedSection key={tier.name} delay={index * 0.1}>
                <GlassCard
                  className={`h-full ${
                    tier.highlighted ? 'relative border-electric-blue/60 ring-1 ring-electric-blue/40' : ''
                  }`}
                >
                  {tier.highlighted ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-electric-blue to-electric-violet px-4 py-1 text-xs font-semibold text-white">
                      Most Popular
                    </span>
                  ) : null}
                  <h3 className="mb-2 text-2xl font-semibold">{tier.name}</h3>
                  <p className="mb-4 text-sm text-muted-foreground">{tier.description}</p>
                  <div className="mb-6 flex items-end gap-1">
                    <span className="text-4xl font-display font-bold">{tier.price}</span>
                    {tier.price !== 'Custom' ? <span className="text-muted-foreground">/month</span> : null}
                  </div>
                  <ul className="mb-8 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm text-muted-foreground">
                        <Check className="mr-2 h-4 w-4 text-electric-blue" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" className="block">
                    <Button
                      variant={tier.highlighted ? 'default' : 'outline'}
                      className="w-full cursor-pointer"
                    >
                      {tier.cta}
                    </Button>
                  </a>
                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="tech" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="mb-12 text-center text-3xl font-display font-bold sm:text-4xl md:text-5xl">
            Product <span className="gradient-text">Tech Stack</span>
          </h2>
          <div className="space-y-4">
            {techStack.map((item, index) => (
              <AnimatedSection key={item.layer} delay={index * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="glass-effect flex flex-col gap-2 rounded-xl p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="h-5 w-5 text-electric-blue" />
                    <p className="font-semibold">{item.layer}</p>
                  </div>
                  <p className="text-muted-foreground">{item.value}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection>
        <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-center text-3xl font-display font-bold sm:text-4xl md:text-5xl">
            Contact <span className="gradient-text">EDUVIX</span>
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-muted-foreground">
            Book a personalized walkthrough and discover how EDUVIX can simplify operations for your institution.
          </p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <GlassCard hover={false} className="text-center">
              <Mail className="mx-auto mb-4 h-10 w-10 text-electric-blue" />
              <p className="mb-1 text-sm text-muted-foreground">Email</p>
              <a
                href="mailto:info@eduvixtech.com"
                className="text-lg font-semibold hover:text-electric-blue transition-colors"
              >
                info@eduvixtech.com
              </a>
            </GlassCard>
            <GlassCard hover={false} className="text-center">
              <MapPin className="mx-auto mb-4 h-10 w-10 text-electric-blue" />
              <p className="mb-1 text-sm text-muted-foreground">Location</p>
              <p className="text-lg font-semibold">India</p>
            </GlassCard>
          </div>

          <GlassCard className="mt-10 text-center py-12">
            <ShieldCheck className="mx-auto mb-4 h-10 w-10 text-electric-blue" />
            <h3 className="mb-3 text-2xl font-display font-bold">Ready to modernize your school operations?</h3>
            <p className="mx-auto mb-6 max-w-2xl text-muted-foreground">
              Start with EDUVIX and deliver a better digital experience for administrators, teachers, students, and
              parents.
            </p>
            <a href="mailto:info@eduvixtech.com">
              <Button size="lg" className="cursor-pointer">
                Request Demo
              </Button>
            </a>
          </GlassCard>
        </section>
      </AnimatedSection>
    </div>
  );
};

export default Home;
