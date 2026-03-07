import React from 'react';
import { Linkedin, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="glass-effect border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-electric-blue to-electric-violet flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-display font-bold gradient-text">EDUVIX</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Smart SaaS School Management Platform for modern educational institutions.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:info@eduvixtech.com"
                className="text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Platform</h3>
            <ul className="space-y-2">
              <li><a href="#modules" className="text-sm text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer">Modules</a></li>
              <li><a href="#screenshots" className="text-sm text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer">Product Preview</a></li>
              <li><a href="#integrations" className="text-sm text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer">Connected Workflows</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Solutions</h3>
            <ul className="space-y-2">
              <li><a href="#why-eduvix" className="text-sm text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer">Why EDUVIX</a></li>
              <li><a href="#mobile-app" className="text-sm text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer">Access Anywhere</a></li>
              <li><a href="#testimonials" className="text-sm text-muted-foreground hover:text-electric-blue transition-colors cursor-pointer">Platform Highlights</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground">info@eduvixtech.com</li>
              <li className="text-sm text-muted-foreground">India</li>
              <li><a href="#contact" className="text-sm text-electric-blue hover:underline cursor-pointer">Request a Demo</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} EDUVIX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
