import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Zap,
  Shield,
  Smartphone,
  Globe,
  BarChart3,
  Palette,
  Code2,
  Headphones,
  Lock,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Real-Time Processing',
      description:
        'Process transactions and account data in milliseconds with our high-performance API infrastructure.',
      badge: 'Performance',
    },
    {
      icon: Shield,
      title: 'PCI DSS Compliant',
      description:
        'Bank-grade security with PCI DSS Level 1 certification and SOC 2 Type II compliance.',
      badge: 'Security',
    },
    {
      icon: Smartphone,
      title: 'Mobile Banking Ready',
      description: 'Native mobile SDKs for iOS and Android with biometric authentication support.',
      badge: 'Mobile',
    },
    {
      icon: Globe,
      title: 'Multi-Region Support',
      description: 'Deploy across 15+ regions with automatic failover and 99.99% uptime SLA.',
      badge: 'Infrastructure',
    },
    {
      icon: BarChart3,
      title: 'Transaction Analytics',
      description:
        'Advanced fraud detection and spending pattern analysis with machine learning insights.',
      badge: 'Analytics',
    },
    {
      icon: Palette,
      title: 'White-Label Solution',
      description:
        'Fully customizable UI components that seamlessly integrate with your brand identity.',
      badge: 'Customization',
    },
    {
      icon: Code2,
      title: 'RESTful APIs',
      description: 'Comprehensive API documentation with SDKs for Python, Node.js, Java, and .NET.',
      badge: 'Developer',
    },
    {
      icon: Headphones,
      title: 'Technical Support',
      description:
        'Dedicated integration specialists and 24/7 technical support for enterprise clients.',
      badge: 'Support',
    },
    {
      icon: Lock,
      title: 'Data Sovereignty',
      description: 'Your customer data remains in your control with on-premise deployment options.',
      badge: 'Privacy',
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Platform Capabilities
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Enterprise-Grade Banking
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Infrastructure at Scale
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Built for financial institutions that demand reliability, security, and seamless
            integration with existing banking systems and regulatory frameworks.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to modernize your banking infrastructure?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Open Account
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Investment Guide
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
