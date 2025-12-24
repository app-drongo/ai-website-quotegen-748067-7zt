'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sparkles, Zap, Target, Palette, Clock, Heart } from 'lucide-react';

const DEFAULT_FEATURES = {
  sectionTitle: 'Why Choose QuoteGen?',
  sectionSubtitle: 'Powerful features designed to deliver the perfect quote for every moment',
  features: [
    {
      id: 'ai-powered',
      icon: 'Sparkles',
      title: 'AI-Powered Generation',
      description:
        'Advanced machine learning algorithms create unique, contextually relevant quotes tailored to your specific needs and preferences.',
      badge: 'Smart',
    },
    {
      id: 'instant-results',
      icon: 'Zap',
      title: 'Instant Results',
      description:
        'Generate inspiring quotes in seconds with our lightning-fast processing engine. No waiting, just immediate inspiration.',
      badge: 'Fast',
    },
    {
      id: 'personalized',
      icon: 'Target',
      title: 'Personalized Content',
      description:
        'Customize quotes based on mood, topic, length, and style. Get exactly what you need for any situation or audience.',
      badge: 'Custom',
    },
    {
      id: 'multiple-styles',
      icon: 'Palette',
      title: 'Multiple Styles',
      description:
        'Choose from motivational, philosophical, humorous, or professional tones. Perfect for social media, presentations, or personal reflection.',
      badge: 'Versatile',
    },
    {
      id: 'save-favorites',
      icon: 'Heart',
      title: 'Save Favorites',
      description:
        'Build your personal collection of meaningful quotes. Organize, categorize, and access your favorites anytime, anywhere.',
      badge: 'Organized',
    },
    {
      id: 'daily-inspiration',
      icon: 'Clock',
      title: 'Daily Inspiration',
      description:
        'Receive curated quotes delivered to your inbox or app notifications. Start each day with fresh motivation and wisdom.',
      badge: 'Regular',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

const iconMap = {
  Sparkles,
  Zap,
  Target,
  Palette,
  Clock,
  Heart,
};

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];

            return (
              <Card
                key={feature.id}
                className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-colors duration-300 group"
              >
                <CardContent className="p-8">
                  {/* Icon and Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      {IconComponent && <IconComponent className="w-6 h-6" />}
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      <span data-editable={`features[${idx}].description`}>
                        {feature.description}
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-primary/5 border border-border rounded-2xl p-8 sm:p-12">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                Ready to Transform Your Content?
              </h3>
              <p className="text-muted-foreground text-lg mb-6">
                Join thousands of creators, writers, and professionals who trust QuoteGen for their
                daily inspiration needs.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Free forever plan</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Cancel anytime</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
