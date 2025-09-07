import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart,
} from 'lucide-react';

export default function Footer() {
  const footerSections = [
    {
      title: 'Platform',
      links: [
        { name: 'API Gateway', href: '/api-gateway' },
        { name: 'Banking APIs', href: '/banking-apis' },
        { name: 'Payment Rails', href: '/payment-rails' },
        { name: 'Data Analytics', href: '/analytics' },
        { name: 'Compliance Suite', href: '/compliance' },
        { name: 'Developer Portal', href: '/developers' },
      ],
    },
    {
      title: 'Solutions',
      links: [
        { name: 'Digital Banking', href: '/digital-banking' },
        { name: 'Fintech Integration', href: '/fintech' },
        { name: 'Wealth Management', href: '/wealth' },
        { name: 'Lending Platform', href: '/lending' },
        { name: 'Risk Management', href: '/risk' },
        { name: 'Regulatory Reporting', href: '/reporting' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'API Documentation', href: '/docs' },
        { name: 'Integration Guides', href: '/guides' },
        { name: 'Banking Insights', href: '/insights' },
        { name: 'Webinar Series', href: '/webinars' },
        { name: 'Implementation', href: '/implementation' },
        { name: 'System Status', href: '/status' },
      ],
    },
    {
      title: 'Compliance',
      links: [
        { name: 'PCI DSS', href: '/pci-compliance' },
        { name: 'SOX Compliance', href: '/sox' },
        { name: 'GDPR Framework', href: '/gdpr' },
        { name: 'Banking Regulations', href: '/regulations' },
        { name: 'Security Standards', href: '/security' },
        { name: 'Audit Reports', href: '/audits' },
      ],
    },
  ];

  const socialLinks = [
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/openflow' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/openflow' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/openflow' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/openflow' },
    { name: 'GitHub', icon: Github, href: 'https://github.com/openflow' },
  ];

  return (
    <footer className="bg-background border-t border-border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <Link href="/" className="flex items-center space-x-2 mb-4">
                <div className="size-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                  <span className="text-primary-foreground font-bold">OF</span>
                </div>
                <span className="font-bold text-xl">OpenFlow</span>
              </Link>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                Powering the future of financial services with secure, scalable open banking
                infrastructure. Trusted by 500+ financial institutions worldwide for seamless API
                integration.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">partnerships@openflow.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">+1 (888) 673-6356</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-primary flex-shrink-0" />
                <span className="text-muted-foreground">
                  Financial District, New York, NY 10004
                </span>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="space-y-3">
              <h4 className="font-semibold text-sm">Banking Technology Updates</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your business email"
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                <Button size="sm" className="px-3">
                  <ArrowRight className="size-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Weekly insights on open banking trends and regulatory updates. Enterprise-focused
                content only.
              </p>
            </div>
          </div>

          {/* Footer Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-8">
            {footerSections.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-semibold text-sm">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© 2024 OpenFlow Financial Technologies. All rights reserved.</span>
              <span className="hidden sm:inline">•</span>
              <span className="hidden sm:inline flex items-center gap-1">
                Built with <Heart className="size-3 text-primary fill-current" /> for financial
                innovation
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground mr-2">Connect:</span>
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="size-8 rounded-md bg-muted hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
                  >
                    <Icon className="size-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Additional Links */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-4 pt-4 border-t border-border/30">
            <Link
              href="/api-reference"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              API Reference
            </Link>
            <Link
              href="/banking-standards"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Banking Standards
            </Link>
            <Link
              href="/data-governance"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Data Governance
            </Link>
            <Link
              href="/enterprise-support"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Enterprise Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
